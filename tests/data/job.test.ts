import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
    blobPieces,
    bytePieces,
    runJob,
    serveHashing,
    WorkerHasher,
    type FromWorker,
    type HashWorker,
    type JobResult,
    type Pieces,
    type ToWorker,
} from "$data";

const pattern = (length: number) => Uint8Array.from({ length }, (_, at) => (at * 31 + 7) & 0xff);
const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");
const nodeHash = (name: string, bytes: Uint8Array) => createHash(name).update(bytes).digest("hex");
const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
const digestsOf = (result: JobResult) =>
    result.kind === "done" ? Object.fromEntries(result.digests.map(([id, bytes]) => [id, hex(bytes)])) : result;

describe("reading in pieces", () => {
    it("reads a file whole, a piece at a time, each piece once", async () => {
        const bytes = pattern(10_001);
        const pieces = blobPieces(new Blob([bytes]), 4096);
        const read: number[] = [];
        for (let piece = await pieces.next(); piece; piece = await pieces.next()) read.push(piece.length);
        expect(read).toEqual([4096, 4096, 1809]);
        expect(pieces.total).toBe(10_001);
    });

    it("pauses between pieces of a text, not before the first", async () => {
        let pauses = 0;
        const pieces = bytePieces(pattern(10), async () => void pauses++, 4);
        while (await pieces.next());
        expect(pauses).toBe(2);
    });
});

describe("runJob", () => {
    const run = (pieces: Pieces) =>
        runJob(
            ["md5", "md2"],
            null,
            pieces,
            () => {},
            () => false,
        );

    it("fails as unreadable when a file gives no bytes before its end", async () => {
        const empty = { size: 10, slice: () => ({ arrayBuffer: async () => new ArrayBuffer(0) }) } as unknown as Blob;
        expect(await run(blobPieces(empty))).toEqual({ kind: "failed", reason: "unreadable" });
    });

    it("fails as engine when an algorithm breaks on a piece, and does not throw", async () => {
        let reads = 0;
        const broken = { length: 3 } as unknown as Uint8Array;
        expect(await run({ total: 3, next: async () => (++reads > 1 ? null : broken) })).toEqual({
            kind: "failed",
            reason: "engine",
        });
    });

    it("hashes a file read once with every algorithm, as hashing it at once does", async () => {
        const bytes = pattern(1_000_003);
        const heard: number[] = [];
        const result = await runJob(
            ["md5", "sha256", "sha512-256"],
            null,
            blobPieces(new Blob([bytes]), 65_536),
            (done) => heard.push(done),
            () => false,
        );
        expect(digestsOf(result)).toEqual({
            md5: nodeHash("md5", bytes),
            sha256: nodeHash("sha256", bytes),
            "sha512-256": nodeHash("sha512-256", bytes),
        });
        expect(heard[0]).toBe(0);
        expect(heard.at(-1)).toBe(1_000_003);
        expect(heard.length).toBe(17);
    });

    it("hashes nothing at all as the empty input", async () => {
        const result = await runJob(
            ["sha1"],
            null,
            blobPieces(new Blob([])),
            () => {},
            () => false,
        );
        expect(digestsOf(result)).toEqual({ sha1: nodeHash("sha1", new Uint8Array(0)) });
    });

    it("gives HMAC when there is a key", async () => {
        const key = new TextEncoder().encode("key");
        const result = await runJob(
            ["sha256"],
            key,
            bytePieces(pattern(5), tick),
            () => {},
            () => false,
        );
        const { createHmac } = await import("node:crypto");
        expect(digestsOf(result)).toEqual({ sha256: createHmac("sha256", key).update(pattern(5)).digest("hex") });
    });

    it("stops when cancelled, between pieces", async () => {
        let reads = 0;
        const pieces: Pieces = { total: 100, next: async () => (++reads > 3 ? null : new Uint8Array(10)) };
        let cancel = false;
        const result = await runJob(
            ["md5"],
            null,
            pieces,
            (done) => (cancel = done >= 20),
            () => cancel,
        );
        expect(result).toEqual({ kind: "cancelled" });
        expect(reads).toBe(2);
    });

    it("fails as unreadable when the file cannot be read", async () => {
        const pieces: Pieces = {
            total: 10,
            next: () => Promise.reject(new DOMException("gone", "NotReadableError")),
        };
        expect(
            await runJob(
                ["md5"],
                null,
                pieces,
                () => {},
                () => false,
            ),
        ).toEqual({
            kind: "failed",
            reason: "unreadable",
        });
    });
});

/** A worker's scope that the test talks to as the page would. */
function scope() {
    const posted: FromWorker[] = [];
    let listener: ((event: MessageEvent<ToWorker>) => void) | undefined;
    serveHashing(
        {
            addEventListener: (_, heard) => (listener = heard),
            postMessage: (message) => void posted.push(message),
        },
        tick,
    );
    const send = (data: ToWorker) => listener?.({ data } as MessageEvent<ToWorker>);
    const results = () => posted.filter((message) => message.type === "result");
    return { posted, send, results };
}

const until = async (done: () => boolean) => {
    for (let turns = 0; !done() && turns < 1000; turns++) await tick();
};

describe("the worker's side", () => {
    it("answers a job with progress, then its result", async () => {
        const { posted, send, results } = scope();
        send({ type: "start", id: 1, source: { kind: "bytes", bytes: pattern(3) }, algorithms: ["md5"], key: null });
        await until(() => results().length === 1);
        expect(posted[0]).toEqual({ type: "progress", id: 1, done: 0, total: 3 });
        expect(results()).toEqual([
            {
                type: "result",
                id: 1,
                result: {
                    kind: "done",
                    digests: [["md5", new Uint8Array(createHash("md5").update(pattern(3)).digest())]],
                },
            },
        ]);
    });

    it("cancels a job when a newer one comes, and runs the newer one", async () => {
        const { send, results } = scope();
        const big = new Blob([pattern(3_000_000)]);
        send({ type: "start", id: 1, source: { kind: "file", file: big }, algorithms: ["sha256"], key: null });
        send({ type: "start", id: 2, source: { kind: "file", file: big }, algorithms: ["sha256"], key: null });
        send({ type: "start", id: 3, source: { kind: "bytes", bytes: pattern(3) }, algorithms: ["md5"], key: null });
        await until(() => results().length === 3);
        expect(results().map((message) => [message.id, message.type === "result" && message.result.kind])).toEqual([
            [1, "cancelled"],
            [2, "cancelled"],
            [3, "done"],
        ]);
    });

    it("answers a job that breaks as failed, and runs the jobs after it", async () => {
        const { send, results } = scope();
        const broken = { length: 3, subarray: () => ({ length: 3 }) } as unknown as Uint8Array;
        send({ type: "start", id: 1, source: { kind: "bytes", bytes: broken }, algorithms: ["md5"], key: null });
        await until(() => results().length === 1);
        send({ type: "start", id: 2, source: { kind: "bytes", bytes: pattern(3) }, algorithms: ["md5"], key: null });
        await until(() => results().length === 2);
        expect(results().map((message) => [message.id, message.type === "result" && message.result])).toEqual([
            [1, { kind: "failed", reason: "engine" }],
            [2, { kind: "done", digests: [["md5", new Uint8Array(createHash("md5").update(pattern(3)).digest())]] }],
        ]);
    });

    it("answers as failed when telling the page of progress breaks, and runs the jobs after it", async () => {
        const posted: FromWorker[] = [];
        let listener: ((event: MessageEvent<ToWorker>) => void) | undefined;
        let breaks = 1;
        serveHashing(
            {
                addEventListener: (_, heard) => (listener = heard),
                postMessage: (message) => {
                    if (message.type === "progress" && breaks-- > 0) throw new Error("the message could not be sent");
                    posted.push(message);
                },
            },
            tick,
        );
        const send = (data: ToWorker) => listener?.({ data } as MessageEvent<ToWorker>);
        const results = () => posted.filter((message) => message.type === "result");
        send({ type: "start", id: 1, source: { kind: "bytes", bytes: pattern(3) }, algorithms: ["md5"], key: null });
        await until(() => results().length === 1);
        send({ type: "start", id: 2, source: { kind: "bytes", bytes: pattern(3) }, algorithms: ["md5"], key: null });
        await until(() => results().length === 2);
        expect(results().map((message) => [message.id, message.type === "result" && message.result.kind])).toEqual([
            [1, "failed"],
            [2, "done"],
        ]);
    });

    it("cancels a job when the page asks", async () => {
        const { send, results } = scope();
        const text = pattern(20_000_000);
        send({ type: "start", id: 7, source: { kind: "bytes", bytes: text }, algorithms: ["sha512"], key: null });
        send({ type: "cancel", id: 7 });
        await until(() => results().length === 1);
        expect(results()).toEqual([{ type: "result", id: 7, result: { kind: "cancelled" } }]);
    });
});

/** A worker the test answers by hand. */
function fakeWorker() {
    const sent: ToWorker[] = [];
    const worker: HashWorker = {
        onmessage: null,
        onerror: null,
        postMessage: (message) => void sent.push(message),
        terminate: () => {},
    };
    const answer = (data: FromWorker) => worker.onmessage?.({ data } as MessageEvent<FromWorker>);
    return { worker, sent, answer };
}

describe("WorkerHasher", () => {
    const request = { source: { kind: "bytes" as const, bytes: pattern(3) }, algorithms: ["md5" as const], key: null };

    it("makes the worker once, and gives progress and the outcome", async () => {
        const fake = fakeWorker();
        let made = 0;
        const hasher = new WorkerHasher(() => (made++, fake.worker));
        const heard: number[] = [];
        const job = hasher.start(request, (done) => heard.push(done));
        hasher.start(request, () => {});
        expect(made).toBe(1);
        expect(fake.sent.map((message) => [message.type, message.id])).toEqual([
            ["start", 1],
            ["start", 2],
        ]);
        fake.answer({ type: "progress", id: 1, done: 3, total: 3 });
        fake.answer({ type: "result", id: 1, result: { kind: "done", digests: [["md5", new Uint8Array([1])]] } });
        expect(heard).toEqual([3]);
        expect(await job.outcome).toEqual({ kind: "done", digests: new Map([["md5", new Uint8Array([1])]]) });
    });

    it("asks the worker to cancel", () => {
        const fake = fakeWorker();
        const job = new WorkerHasher(() => fake.worker).start(request, () => {});
        job.cancel();
        expect(fake.sent.at(-1)).toEqual({ type: "cancel", id: 1 });
    });

    it("fails as engine when no worker can be made, and tries again next time", async () => {
        const fake = fakeWorker();
        let refuse = true;
        const hasher = new WorkerHasher(() => {
            if (refuse) throw new DOMException("refused by the page's CSP", "SecurityError");
            return fake.worker;
        });
        expect(await hasher.start(request, () => {}).outcome).toEqual({ kind: "failed", reason: "engine" });
        refuse = false;
        hasher.start(request, () => {});
        expect(fake.sent.length).toBe(1);
    });

    it("fails the jobs under way as engine when the worker breaks", async () => {
        const fake = fakeWorker();
        const job = new WorkerHasher(() => fake.worker).start(request, () => {});
        fake.worker.onerror?.(new Event("error") as ErrorEvent);
        expect(await job.outcome).toEqual({ kind: "failed", reason: "engine" });
    });
});
