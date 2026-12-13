// The page's state: what is hashed, which algorithms, how values are written, the HMAC key, the value pasted to
// compare — and what the page draws of it. No words, no DOM.

import {
    ALGORITHMS,
    algorithm,
    computable,
    DEFAULT_ALGORITHMS,
    inOrder,
    judge,
    readExpected,
    written,
    type AlgorithmId,
    type AlgorithmKind,
    type HashFailure,
    type Hashing,
    type HashJob,
    type HashOutcome,
    type Input,
    type Keeping,
    type LineEnding,
    type Notation,
    type Preferences,
    textSize,
    type Verdict,
} from "$domain";
import type { Flag, HashEvent, SizeClass, VerifyResult } from "./events";
import type { Clipboard, Timers } from "./ports";
import { fitsTheBox } from "./text-box";

/** What the page shows of a file — the platform's file has at least these. */
export interface FileFacts {
    readonly name: string;
    /** In bytes. */
    readonly size: number;
}

export type Phase =
    /** Nothing to hash: no text, no file. */
    | "empty"
    | "hashing"
    | "done"
    /** Someone stopped it. */
    | "cancelled"
    | "failed";

export type RowState =
    | "value"
    /**
     * The value of what was there a moment ago, kept while the new one comes so that typing does not make the rows
     * flicker. It is not copied.
     */
    | "stale"
    /** Being hashed. */
    | "pending"
    /** A key is given and this algorithm has no HMAC. */
    | "no-hmac"
    /** No value: nothing to hash, or the hashing stopped short. */
    | "none";

/** One algorithm turned on, and its value. */
export interface Row {
    readonly id: AlgorithmId;
    readonly name: string;
    readonly bits: number;
    readonly kind: AlgorithmKind;
    /** Collisions can be made — not for anything where someone could pick the input. */
    readonly broken: boolean;
    readonly state: RowState;
    /** Written as chosen; empty unless the state is "value" or "stale". */
    readonly value: string;
    /** It is the value pasted to compare. */
    readonly matched: boolean;
    /** Its value can be copied: it is the value of what is hashed now. */
    readonly canCopy: boolean;
    /** Copied a moment ago. */
    readonly copied: boolean;
}

/** One algorithm in the list to turn on or off. */
export interface Choice {
    readonly id: AlgorithmId;
    readonly name: string;
    readonly bits: number;
    readonly kind: AlgorithmKind;
    readonly broken: boolean;
    /** It has an HMAC. */
    readonly hmac: boolean;
    /** A key is given and it has no HMAC: turned on, it gives no value now. */
    readonly noHmac: boolean;
    readonly on: boolean;
    /** It is the last one on — it cannot be turned off. */
    readonly last: boolean;
}

/** What comparing the pasted value says. */
export type Check =
    /** No hash value was found in what was pasted. */
    | { readonly kind: "unreadable" }
    /** Hashing is not done — it is compared when it is. */
    | { readonly kind: "waiting" }
    /** It looks like the value of these algorithms, which are on but have no HMAC — and a key is given. */
    | { readonly kind: "no-hmac"; readonly algorithms: readonly AlgorithmId[] }
    | Verdict;

export interface HashView {
    /** What is hashed: the text, or a file in its place. */
    readonly input: "text" | "file";
    /** The text as typed — kept while a file takes its place. */
    readonly text: string;
    readonly file: FileFacts | null;
    /** The text, when it is too long for the text box: the box gives way to it, shown by its size in bytes as hashed. */
    readonly longText: { readonly size: number } | null;
    readonly phase: Phase;
    /** Why the hashing failed, while the phase is "failed". */
    readonly failure: HashFailure | null;
    /** How much is hashed, 0–100, while hashing something big enough to take a while; null otherwise. */
    readonly progress: number | null;
    /** The hashing can be stopped: it shows how far it has come. */
    readonly canCancel: boolean;
    /** What was stopped or failed can be hashed again. */
    readonly canRetry: boolean;
    /** The algorithms turned on, in the order shown. */
    readonly rows: readonly Row[];
    /** Every algorithm, in the order shown. */
    readonly choices: readonly Choice[];
    /** How many algorithms are off — there to turn on. */
    readonly more: number;
    readonly notation: Notation;
    /** Uppercase has something to change: the values are written in hexadecimal. */
    readonly canUppercase: boolean;
    readonly lineEnding: LineEnding;
    /** How lines end has something to change: a text is hashed, not a file. */
    readonly lineEndingApplies: boolean;
    /** The HMAC key as typed; empty for plain hashes. Never kept. */
    readonly key: string;
    /** The value pasted to compare, as pasted. */
    readonly expected: string;
    /** What comparing says; null with nothing pasted. */
    readonly check: Check | null;
    /** The algorithms the pasted value could be that are off — there to turn on at once; empty with none. */
    readonly offered: readonly AlgorithmId[];
    /** There is a value to copy. */
    readonly canCopyAll: boolean;
    /** All values were copied a moment ago. */
    readonly copiedAll: boolean;
    /** The browser refused to copy, a moment ago. */
    readonly copyFailed: boolean;
}

/** What comparing says, as counted — but a match, counted with its algorithm. */
const VERIFY_RESULT: Readonly<Record<Exclude<Check["kind"], "waiting" | "match">, Exclude<VerifyResult, "match">>> = {
    mismatch: "mismatch",
    "not-computed": "not_computed",
    "no-hmac": "no_hmac",
    "unknown-length": "unknown_length",
    unreadable: "unreadable",
};

/** How long typing must stop before it counts — the same as the blog's search. */
const SETTLE_MS = 1500;
/** How long "copied" (or "could not copy") shows. */
const NOTICE_MS = 2000;
/** How long the values before stay while new ones come. */
const STALE_MS = 150;
/** From how many bytes the hashing shows how far it has come, with a way to stop it. */
const BIG = 4 * 1024 * 1024;
const MIB = 1024 * 1024;

type Listener = (view: HashView) => void;
type EventListener = (event: HashEvent) => void;

/** The hashed input counted last — so the same one is not counted twice in a row. */
interface Counted<F> {
    readonly input: string | F;
    readonly keyed: boolean;
}

/** The page's state. `F` is the platform's file. */
export class HashModel<F extends FileFacts> {
    readonly #hashing: Hashing<F>;
    readonly #keeping: Keeping;
    readonly #clipboard: Clipboard;
    readonly #timers: Timers;
    readonly #listeners = new Set<Listener>();
    readonly #eventListeners = new Set<EventListener>();
    readonly #unwatch: () => void;

    #preferences: Preferences;
    #text = "";
    /** The size of a text too long for the box, for the text and line ending it was counted for. */
    #longText: { readonly text: string; readonly lineEnding: LineEnding; readonly size: number } | null = null;
    #file: F | null = null;
    #key = "";
    #expected = "";

    /** The values of what is hashed now, under the key now. */
    #digests = new Map<AlgorithmId, Uint8Array>();
    /** The values shown a moment ago, before the input changed. */
    #stale: ReadonlyMap<AlgorithmId, Uint8Array> = new Map();
    #phase: Phase = "empty";
    #failure: HashFailure | null = null;
    #progress: number | null = null;
    #job: HashJob | null = null;
    /** The algorithms the job under way hashes. */
    #jobAlgorithms: readonly AlgorithmId[] = [];
    /** Counts each start, so what a newer start overtook is let go. */
    #turn = 0;
    #disposed = false;

    #copied: AlgorithmId | "all" | null = null;
    #copyFailed = false;

    #counted: Counted<F> | null = null;
    #checkCounted: string | null = null;
    /** The pasted value stayed the same long enough to count what comparing says. */
    #expectedSettled = false;

    #stopStale: () => void = nothing;
    #stopNotice: () => void = nothing;
    #stopHashCount: () => void = nothing;
    #stopCheckCount: () => void = nothing;

    #view: HashView;

    constructor(hashing: Hashing<F>, keeping: Keeping, clipboard: Clipboard, timers: Timers) {
        this.#hashing = hashing;
        this.#keeping = keeping;
        this.#clipboard = clipboard;
        this.#timers = timers;
        this.#preferences = keeping.load();
        this.#view = this.#viewNow();
        this.#unwatch = keeping.watch((preferences) => this.#adopt(preferences));
    }

    get view(): HashView {
        return this.#view;
    }

    /** `run` now, and at every change until the returned function is called — the store contract Svelte reads. */
    subscribe(run: Listener): () => void {
        run(this.#view);
        this.#listeners.add(run);
        return () => {
            this.#listeners.delete(run);
        };
    }

    /** `listener` hears each thing that happens, until the returned function is called. */
    onEvent(listener: EventListener): () => void {
        this.#eventListeners.add(listener);
        return () => {
            this.#eventListeners.delete(listener);
        };
    }

    /** The text typed — it takes the place of a file. */
    setText(text: string): void {
        if (this.#file === null && text === this.#text) return;
        this.#text = text;
        this.#file = null;
        this.#rehash();
    }

    /** A file chosen or dropped — it takes the place of the text, which is kept for when the file is taken away. */
    chooseFile(file: F): void {
        this.#file = file;
        this.#rehash();
    }

    /** Back to the text. */
    clearFile(): void {
        if (this.#file === null) return;
        this.#file = null;
        this.#rehash();
    }

    /** The HMAC key; empty for plain hashes. */
    setKey(key: string): void {
        if (key === this.#key) return;
        this.#key = key;
        this.#rehash();
    }

    setUppercase(on: boolean): void {
        if (on === this.#preferences.notation.uppercase) return;
        this.#keep({ ...this.#preferences, notation: { ...this.#preferences.notation, uppercase: on } });
        this.#emit({ type: "option", option: "uppercase", checked: flag(on) });
        this.#show();
    }

    setBase64(on: boolean): void {
        if (on === this.#preferences.notation.base64) return;
        this.#keep({ ...this.#preferences, notation: { ...this.#preferences.notation, base64: on } });
        this.#emit({ type: "option", option: "base64", checked: flag(on) });
        this.#show();
    }

    setLineEnding(lineEnding: LineEnding): void {
        if (lineEnding === this.#preferences.lineEnding) return;
        this.#keep({ ...this.#preferences, lineEnding });
        this.#emit({ type: "option", option: "crlf", checked: flag(lineEnding === "crlf") });
        if (this.#file === null) this.#rehash();
        else this.#show();
    }

    /** Turns `id` on or off — never the last one off. */
    toggle(id: AlgorithmId, on: boolean): void {
        const algorithms = this.#preferences.algorithms;
        if (on === algorithms.includes(id)) return;
        const next = on ? inOrder([...algorithms, id]) : algorithms.filter((each) => each !== id);
        if (next.length === 0) return;
        this.#keep({ ...this.#preferences, algorithms: next });
        this.#emit({ type: "algorithm", algorithm: id, action: on ? "on" : "off", count: next.length });
        this.#more();
    }

    /** Turns these on — the ones a pasted value could be. */
    turnOn(ids: readonly AlgorithmId[]): void {
        const algorithms = this.#preferences.algorithms;
        const added = inOrder(ids).filter((id) => !algorithms.includes(id));
        if (added.length === 0) return;
        const next = inOrder([...algorithms, ...added]);
        this.#keep({ ...this.#preferences, algorithms: next });
        for (const id of added) this.#emit({ type: "algorithm", algorithm: id, action: "on", count: next.length });
        this.#more();
    }

    /** Back to the algorithms on at first. */
    resetAlgorithms(): void {
        const algorithms = this.#preferences.algorithms;
        const same =
            algorithms.length === DEFAULT_ALGORITHMS.length &&
            algorithms.every((id, at) => id === DEFAULT_ALGORITHMS[at]);
        if (same) return;
        this.#keep({ ...this.#preferences, algorithms: DEFAULT_ALGORITHMS });
        this.#more();
    }

    /** The value pasted to compare. */
    setExpected(text: string): void {
        if (text === this.#expected) return;
        this.#expected = text;
        this.#expectedSettled = false;
        this.#stopCheckCount();
        if (text.trim() !== "") {
            this.#stopCheckCount = this.#timers.after(SETTLE_MS, () => {
                this.#expectedSettled = true;
                this.#countCheck();
            });
        }
        this.#show();
    }

    /** Stops the hashing. */
    cancel(): void {
        if (this.#phase !== "hashing") return;
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#phase = "cancelled";
        this.#progress = null;
        this.#dropStale();
        this.#emit({ type: "cancel", method: this.#file === null ? "text" : "file" });
        this.#show();
    }

    /** Hashes again what was cancelled or failed. */
    retry(): void {
        if (this.#phase !== "cancelled" && this.#phase !== "failed") return;
        this.#failure = null;
        this.#start();
    }

    /** Copies the value of `id`, as written. Call it inside the press. */
    copy(id: AlgorithmId): void {
        const digest = this.#digests.get(id);
        if (digest === undefined || !this.#values().has(id)) return;
        this.#write(written(digest, this.#preferences.notation), id);
    }

    /** Copies every value shown, a line each: "SHA-256: …". Call it inside the press. */
    copyAll(): void {
        const lines = this.#view.rows.filter((row) => row.state === "value").map((row) => `${row.name}: ${row.value}`);
        if (lines.length === 0) return;
        this.#write(lines.join("\n"), "all");
    }

    /** Stops everything: the hashing (and what it holds), the timers, the watching. */
    dispose(): void {
        this.#disposed = true;
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#hashing.close();
        this.#stopStale();
        this.#stopNotice();
        this.#stopHashCount();
        this.#stopCheckCount();
        this.#unwatch();
        this.#listeners.clear();
        this.#eventListeners.clear();
    }

    /** What is hashed changed — the text, the file, the key, or how a text's lines end: its values start over. */
    #rehash(): void {
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#stopHashCount();
        this.#failure = null;
        this.#progress = null;
        if (this.#file === null && this.#text === "") {
            this.#digests = new Map();
            this.#dropStale();
            this.#phase = "empty";
            this.#show();
            return;
        }
        if (this.#digests.size > 0) {
            this.#stale = this.#digests;
            this.#stopStale();
            this.#stopStale = this.#timers.after(STALE_MS, () => {
                this.#stale = new Map();
                this.#show();
            });
        }
        this.#digests = new Map();
        this.#start();
    }

    /** Algorithms were turned on: hashes what has no value yet, unless nothing is hashed or it was stopped. */
    #more(): void {
        const under = this.#phase === "hashing" && this.#needed().every((id) => this.#jobAlgorithms.includes(id));
        if (!under && (this.#phase === "hashing" || this.#phase === "done")) this.#start();
        else this.#show();
    }

    /** The algorithms on that give a value under the key now and have none yet. */
    #needed(): AlgorithmId[] {
        return computable({ algorithms: this.#preferences.algorithms, key: this.#key }).filter(
            (id) => !this.#digests.has(id),
        );
    }

    /** Hashes, with the algorithms that have no value yet. */
    #start(): void {
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#progress = null;
        const needed = this.#needed();
        if (needed.length === 0) {
            this.#phase = "done";
            this.#dropStale();
            this.#show();
            this.#settled();
            return;
        }
        const turn = this.#turn;
        const input: Input<F> =
            this.#file === null ? { kind: "text", text: this.#text } : { kind: "file", file: this.#file };
        const settings = { algorithms: needed, lineEnding: this.#preferences.lineEnding, key: this.#key };
        const job = this.#hashing.start(input, settings, (done, total) => this.#advanced(turn, done, total));
        this.#job = job;
        this.#jobAlgorithms = needed;
        this.#phase = "hashing";
        this.#show();
        void job.outcome.then((outcome) => this.#finished(turn, outcome));
    }

    #advanced(turn: number, done: number, total: number): void {
        if (turn !== this.#turn || total < BIG) return;
        const progress = Math.floor((done * 100) / total);
        if (progress === this.#progress) return;
        this.#progress = progress;
        this.#show();
    }

    #finished(turn: number, outcome: HashOutcome): void {
        if (turn !== this.#turn) return;
        this.#job = null;
        this.#progress = null;
        this.#dropStale();
        if (outcome.kind === "done") {
            for (const [id, digest] of outcome.digests) this.#digests.set(id, digest);
            this.#phase = "done";
            this.#show();
            this.#settled();
            return;
        }
        this.#phase = outcome.kind === "cancelled" ? "cancelled" : "failed";
        this.#failure = outcome.kind === "failed" ? outcome.reason : null;
        this.#show();
    }

    /** Values came for everything on: counts them, and what comparing says. */
    #settled(): void {
        this.#stopHashCount();
        if (this.#file !== null) this.#countHash();
        else this.#stopHashCount = this.#timers.after(SETTLE_MS, () => this.#countHash());
        if (this.#expectedSettled) this.#countCheck();
    }

    #countHash(): void {
        if (this.#phase !== "done") return;
        // No value is shown — a key, and only algorithms without HMAC on: there is nothing to count.
        const count = this.#values().size;
        if (count === 0) return;
        const input = this.#file ?? this.#text;
        const keyed = this.#key !== "";
        if (this.#counted?.input === input && this.#counted.keyed === keyed) return;
        this.#counted = { input, keyed };
        if (this.#file === null) this.#emit({ type: "hash", method: "text", count, hmac: flag(keyed) });
        else this.#emit({ type: "hash", method: "file", count, hmac: flag(keyed), size: sizeClass(this.#file.size) });
    }

    #countCheck(): void {
        const check = this.#view.check;
        if (check === null || check.kind === "waiting") return;
        const counted = `${check.kind}\n${this.#expected}`;
        if (counted === this.#checkCounted) return;
        this.#checkCounted = counted;
        if (check.kind === "match") this.#emit({ type: "verify", result: "match", algorithm: check.algorithms[0]! });
        else this.#emit({ type: "verify", result: VERIFY_RESULT[check.kind] });
    }

    #write(text: string, what: AlgorithmId | "all"): void {
        const copying = this.#clipboard.write(text);
        void copying.then((copied) => {
            if (this.#disposed) return;
            this.#copied = copied ? what : null;
            this.#copyFailed = !copied;
            this.#stopNotice();
            this.#stopNotice = this.#timers.after(NOTICE_MS, () => {
                this.#copied = null;
                this.#copyFailed = false;
                this.#show();
            });
            if (copied) this.#emit({ type: "copy", algorithm: what });
            this.#show();
        });
    }

    /** Preferences saved in another tab. */
    #adopt(preferences: Preferences): void {
        const lineEnding = this.#preferences.lineEnding;
        this.#preferences = preferences;
        if (preferences.lineEnding !== lineEnding && this.#file === null) this.#rehash();
        else this.#more();
    }

    #keep(preferences: Preferences): void {
        this.#preferences = preferences;
        this.#keeping.save(preferences);
    }

    #dropStale(): void {
        this.#stopStale();
        this.#stale = new Map();
    }

    /** The values of the algorithms on that give one under the key now. */
    #values(): ReadonlyMap<AlgorithmId, Uint8Array> {
        const values = new Map<AlgorithmId, Uint8Array>();
        for (const id of computable({ algorithms: this.#preferences.algorithms, key: this.#key })) {
            const digest = this.#digests.get(id);
            if (digest !== undefined) values.set(id, digest);
        }
        return values;
    }

    /** The text's size, when it is too long for the box — counted once for each text and line ending. */
    #longTextSize(): { readonly size: number } | null {
        if (fitsTheBox(this.#text)) return null;
        const { lineEnding } = this.#preferences;
        const counted = this.#longText;
        if (counted?.text === this.#text && counted.lineEnding === lineEnding) return { size: counted.size };
        const size = textSize(this.#text, lineEnding);
        this.#longText = { text: this.#text, lineEnding, size };
        return { size };
    }

    #check(): Check | null {
        if (this.#expected.trim() === "") return null;
        const expected = readExpected(this.#expected);
        if (expected === null) return { kind: "unreadable" };
        const verdict = judge(expected, this.#values());
        if (verdict.kind === "match" || verdict.kind === "unknown-length") return verdict;
        if (this.#phase !== "done") return { kind: "waiting" };
        if (verdict.kind === "mismatch") return verdict;
        // Done, and nothing computed was of its length: the ones it could be that are off can be turned on; the ones on
        // gave nothing because they have no HMAC.
        const off = verdict.algorithms.filter((id) => !this.#preferences.algorithms.includes(id));
        return off.length > 0
            ? { kind: "not-computed", algorithms: off }
            : { kind: "no-hmac", algorithms: verdict.algorithms };
    }

    #viewNow(): HashView {
        const preferences = this.#preferences;
        const check = this.#check();
        const matched = check?.kind === "match" ? check.algorithms : [];
        const rows = preferences.algorithms.map((id): Row => {
            const each = algorithm(id);
            const state = this.#rowState(id);
            const bytes =
                state === "value" ? this.#digests.get(id) : state === "stale" ? this.#stale.get(id) : undefined;
            return {
                id,
                name: each.name,
                bits: each.bits,
                kind: each.kind,
                broken: each.broken,
                state,
                value: bytes === undefined ? "" : written(bytes, preferences.notation),
                matched: state === "value" && matched.includes(id),
                canCopy: state === "value",
                copied: this.#copied === id,
            };
        });
        const on = preferences.algorithms;
        return {
            input: this.#file === null ? "text" : "file",
            text: this.#text,
            file: this.#file === null ? null : { name: this.#file.name, size: this.#file.size },
            longText: this.#longTextSize(),
            phase: this.#phase,
            failure: this.#phase === "failed" ? this.#failure : null,
            progress: this.#phase === "hashing" ? this.#progress : null,
            canCancel: this.#phase === "hashing" && this.#progress !== null,
            canRetry: this.#phase === "cancelled" || this.#phase === "failed",
            rows,
            choices: ALGORITHMS.map((each) => ({
                id: each.id,
                name: each.name,
                bits: each.bits,
                kind: each.kind,
                broken: each.broken,
                hmac: each.hmac,
                noHmac: this.#key !== "" && !each.hmac,
                on: on.includes(each.id),
                last: on.length === 1 && on[0] === each.id,
            })),
            more: ALGORITHMS.length - on.length,
            notation: preferences.notation,
            canUppercase: !preferences.notation.base64,
            lineEnding: preferences.lineEnding,
            lineEndingApplies: this.#file === null,
            key: this.#key,
            expected: this.#expected,
            check,
            offered: check?.kind === "not-computed" ? check.algorithms : [],
            canCopyAll: rows.some((row) => row.canCopy),
            copiedAll: this.#copied === "all",
            copyFailed: this.#copyFailed,
        };
    }

    #rowState(id: AlgorithmId): RowState {
        if (this.#phase === "empty") return "none";
        if (this.#key !== "" && !algorithm(id).hmac) return "no-hmac";
        if (this.#digests.has(id)) return "value";
        if (this.#phase !== "hashing") return "none";
        return this.#stale.has(id) ? "stale" : "pending";
    }

    #show(): void {
        if (this.#disposed) return;
        this.#view = this.#viewNow();
        for (const listener of this.#listeners) listener(this.#view);
    }

    #emit(event: HashEvent): void {
        for (const listener of this.#eventListeners) listener(event);
    }
}

/** How big `bytes` is, roughly. */
export function sizeClass(bytes: number): SizeClass {
    if (bytes < MIB) return "under_1mb";
    if (bytes < 100 * MIB) return "under_100mb";
    if (bytes < 1024 * MIB) return "under_1gb";
    return "1gb_or_more";
}

function flag(on: boolean): Flag {
    return on ? "true" : "false";
}

function nothing(): void {}
