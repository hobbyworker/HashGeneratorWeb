// What the hash generator shows in a state — Svelte drawn once on the server, read as text. The rules are the
// presentation's (tested there); this checks the interface draws them, in the words of the language shown.

import { render } from "svelte/server";
import { describe, expect, it } from "vitest";
import { ALGORITHMS, DEFAULT_PREFERENCES, hex, type Preferences } from "$domain";
import { TabsModel, type AddressPlace, type HashModel } from "$presentation";
import { Words } from "$ui";
import App from "../../src/ui/App.svelte";
import Explain from "../../src/ui/Explain.svelte";
import { en as explainedEn } from "../../src/ui/explain/en";
import { ko as explainedKo } from "../../src/ui/explain/ko";
import { fake, flush, MemoryAddress, setUp } from "../support/fakes";

/** The model a test sets up, as the interface takes it: its files are the browser's. */
const asDrawn = (model: unknown) => model as HashModel<File>;

/** The words in `language`, loaded. */
async function wordsIn(language: "en" | "ko"): Promise<Words> {
    const words = new Words();
    await words.show(language);
    return words;
}

/** The explanations' tab, at `algorithm`'s page or — with none — at the guide. */
const explanations = (algorithm: string | null = null): AddressPlace => ({ tab: "algorithms", algorithm });

/** The tabs, at `place` — the hash generator's tab when none is given. */
const tabsAt = (place?: AddressPlace) => new TabsModel(new MemoryAddress(place));

/** `html` as text, its tags, comments and styles taken out. */
const textOf = (html: string) =>
    html
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<style[\s\S]*?<\/style>/g, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

/** What `model` draws, as text with its tags taken out. */
async function shown(
    model: unknown,
    language: "en" | "ko" = "ko",
    tabs = tabsAt(),
): Promise<{ html: string; text: string }> {
    const { body } = render(App, { props: { model: asDrawn(model), tabs, words: await wordsIn(language) } });
    return { html: body, text: textOf(body) };
}

function withAlgorithms(algorithms: Preferences["algorithms"]) {
    return setUp({ ...DEFAULT_PREFERENCES, algorithms });
}

describe("App", () => {
    it("draws nothing until the words of the page's language are there", () => {
        const { model } = setUp();
        const { body } = render(App, { props: { model: asDrawn(model), tabs: tabsAt(), words: new Words() } });
        expect(body.replace(/<!--[\s\S]*?-->/g, "").trim()).toBe("");
    });

    it("asks for a text or a file, with nothing hashed", async () => {
        const { model } = setUp();
        const { html, text } = await shown(model);
        expect(html).toContain('placeholder="글을 입력하거나 파일을 여기로 끌어 놓으세요"');
        expect(text).toContain("파일 고르기");
        expect(text).toContain("Windows 줄바꿈(CRLF)");
        expect(text).toContain("글을 입력하거나 파일을 고르면 여기에 해시 값이 나옵니다.");
        // The way to the others: its name, how many of all are on, and the count read aloud.
        expect(text).toContain(`알고리즘 고르기 4/${ALGORITHMS.length} 알고리즘 4개`);
        expect(html).toContain('lang="ko"');
        expect(html).toContain('dir="ltr"');
    });

    it("shows each value with its copy button, and marks the algorithms weak against collisions", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        const { html, text } = await shown(model);
        expect(text).toContain(`MD5 충돌 공격에 약함 ${hex(fake("md5", 0))} SHA-1`);
        expect(text).toContain(`SHA-1 충돌 공격에 약함 ${hex(fake("sha1", 0))} SHA-256`);
        expect(text).toContain(`SHA-256 ${hex(fake("sha256", 0))} SHA-512`);
        // The copy button is an icon: its name is read aloud and shown on hover.
        expect(html).toContain('aria-label="SHA-256 복사"');
        expect(html).toContain('title="SHA-256 복사"');
        expect(html).not.toMatch(/>\s*복사\s*</);
        // The list ends with the way to the algorithms that are off.
        expect(text).toContain(`${hex(fake("sha512", 0))} 다른 알고리즘 켜기 — ${ALGORITHMS.length - 4}개 더`);
        expect(text).not.toContain("글을 입력하거나 파일을 고르면");
    });

    it("shows a file in place of the text, with its size", async () => {
        const { model } = setUp();
        model.chooseFile({ name: "ubuntu.iso", size: 4_200_000_000 });
        const { html, text } = await shown(model, "en");
        expect(text).toContain("ubuntu.iso 4.2 GB");
        expect(html).toContain('aria-label="Remove the file"');
        expect(html).not.toContain("<textarea");
        // A file is hashed as it is: no line-ending option.
        expect(text).not.toContain("CRLF");
        expect(text).toContain("MD5 Weak against collisions Calculating…");
    });

    it("shows a text too long for the box in its place, with its size and a way to clear it", async () => {
        const { model } = setUp();
        model.setText("a".repeat(2_000_000));
        const { html, text } = await shown(model);
        expect(text).toContain("글이 길어 펼쳐 보이지 않습니다 2MB");
        expect(html).toContain('aria-label="글 지우기"');
        expect(html).not.toContain("<textarea");
        // It is a text: how its lines end still counts.
        expect(text).toContain("Windows 줄바꿈(CRLF)");
    });

    it("shows how far a big file has come, and a way to stop", async () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "big.iso", size: 100 * 1024 * 1024 });
        hasher.last.progress(40 * 1024 * 1024, 100 * 1024 * 1024);
        const { html, text } = await shown(model);
        expect(html).toContain('value="40"');
        expect(text).toContain("계산 중 40% 취소");
    });

    it("says it was stopped, or why it failed, with a way to try again", async () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "big.iso", size: 10 });
        model.cancel();
        expect((await shown(model)).text).toContain("계산을 취소했습니다. 다시 계산");
        model.retry();
        hasher.last.finish({ kind: "failed", reason: "unreadable" });
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect((await shown(model)).text).toContain(
            "파일을 읽지 못했습니다. 파일이 옮겨지거나 지워지지 않았는지 확인한 뒤 다시 골라 주세요. 다시 계산",
        );
    });

    it("marks the algorithms without an HMAC when a key is given", async () => {
        const { model, hasher } = withAlgorithms(["sha256", "crc32"]);
        model.setKey("k");
        model.setText("abc");
        await hasher.done();
        const { text } = await shown(model);
        expect(text).toContain("CRC-32 HMAC 없음 다른 알고리즘 켜기");
    });

    it("says on the copy button that it copied, a moment ago", async () => {
        const { model, hasher, clipboard } = setUp();
        model.setText("abc");
        await hasher.done();
        model.copy("md5");
        await flush();
        const { html } = await shown(model);
        expect(clipboard.texts).toEqual([hex(fake("md5", 0))]);
        expect(html).toContain('aria-label="복사됨"');
        expect(html).toContain('title="복사됨"');
        expect(html).toContain('title="SHA-1 복사"');
    });

    it("ends the list without the way to others when every algorithm is on", async () => {
        const { model, hasher } = withAlgorithms(ALGORITHMS.map((each) => each.id));
        model.setText("abc");
        await hasher.done();
        const { text } = await shown(model);
        expect(text).toContain(`알고리즘 고르기 ${ALGORITHMS.length}/${ALGORITHMS.length}`);
        expect(text).not.toContain("다른 알고리즘 켜기");
    });

    it("says what comparing found, in words", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setExpected(hex(fake("sha256", 0)));
        expect((await shown(model)).text).toContain("일치합니다 — SHA-256");
        expect((await shown(model)).text).toContain("SHA-256 일치");
        model.setExpected("ab".repeat(4));
        expect((await shown(model)).text).toContain(
            "CRC-32, CRC-32C, Adler-32 또는 xxHash32 값으로 보입니다. 켜면 비교합니다. 켜기",
        );
        model.setExpected("ab".repeat(32));
        expect((await shown(model)).text).toContain("일치하지 않습니다. SHA-256 값과 다릅니다.");
        model.setExpected("ab".repeat(10));
        expect((await shown(model)).text).toContain("80비트 값을 내는 알고리즘이 없습니다.");
        model.setExpected("no hash here");
        expect((await shown(model)).text).toContain("해시 값을 찾지 못했습니다.");
    });

    it("lists every algorithm in the picker, in its kind, the last one on not to be turned off", async () => {
        const { model } = withAlgorithms(["sha256"]);
        const { html, text } = await shown(model);
        expect(text).toContain("알고리즘 고르기");
        expect(text).toContain("암호학적 해시");
        expect(text).toContain("체크섬");
        expect(text).toContain("빠른 해시 (암호용 아님)");
        expect(text).toContain("SHA-256 256비트");
        expect(text).toContain("알고리즘 1개");
        expect(html.match(/type="checkbox"[^>]*disabled/g)).toHaveLength(1);
    });

    it("puts the two tabs above, the hash generator's open, and makes each name a way to its explanation", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        const { html, text } = await shown(model);
        expect(text.startsWith("해시 계산 알고리즘 설명 ")).toBe(true);
        expect(html).toContain('role="tablist" aria-label="보기"');
        expect(html).toMatch(/id="hg-tab-hash" aria-selected="true"/);
        expect(html).toMatch(/id="hg-tab-algorithms" aria-selected="false"/);
        expect(html).toMatch(/id="hg-panel-algorithms"[^>]*hidden/);
        expect(html).not.toMatch(/id="hg-panel-hash"[^>]*hidden/);
        // The row's name, and each line of the picker.
        expect(html).toContain('title="SHA-256 설명"');
        expect(html).toContain('aria-label="SHA3-256 설명"');
    });

    it("opens on the explanations when the address says so", async () => {
        const { model } = setUp();
        const { html } = await shown(model, "ko", tabsAt(explanations("sha256")));
        expect(html).toMatch(/id="hg-tab-algorithms" aria-selected="true"/);
        expect(html).toMatch(/id="hg-panel-hash"[^>]*hidden/);
        expect(html).not.toMatch(/id="hg-panel-algorithms"[^>]*hidden/);
    });

    it("draws a build's parts in the language shown", async () => {
        const { model } = setUp();
        const words = await wordsIn("ko");
        const Part = (await import("../support/Part.svelte")).default;
        const { body } = render(App, {
            props: { model: asDrawn(model), tabs: tabsAt(), words, buttonRowItem: Part, footer: Part },
        });
        expect(body.match(/data-part="ko"/g)).toHaveLength(2);
    });
});

describe("Explain", () => {
    /** What the explanations draw at `place`, in `language`. */
    async function explained(place: AddressPlace, language: "en" | "ko" = "ko") {
        const { model } = setUp();
        const { body } = render(Explain, {
            props: {
                model: asDrawn(model),
                tabs: tabsAt(place),
                words: await wordsIn(language),
                explained: language === "ko" ? explainedKo : explainedEn,
            },
        });
        return { html: body, text: textOf(body) };
    }

    it("says what a hash is and which to choose, with no algorithm chosen", async () => {
        const { text } = await explained(explanations());
        expect(text).toContain("해시란 해시 함수는");
        expect(text).toContain("세 종류 암호학적 해시 같은 값을 내는");
        expect(text).toContain("내려받은 파일 확인 페이지에 적힌 알고리즘을 고르세요. 적혀 있지 않다면: SHA-256");
        expect(text).toContain("피할 것 충돌이 실제로 만들어졌습니다. 오래된 값과 맞춰 볼 때만 쓰세요: MD5 SHA-1");
        expect(text).toContain("비밀번호 저장 여기 있는 어느 것도 맞지 않습니다.");
    });

    it("shows an algorithm's facts, how it is calculated and its family", async () => {
        const { html, text } = await explained(explanations("sha256"));
        expect(text).toContain("SHA-256 암호학적 해시 · 256비트 · SHA-2 계열");
        expect(text).toContain("구조 메르클–담고르");
        expect(text).toContain("블록 512비트(64바이트)");
        expect(text).toContain("라운드 64 상태 32비트 워드 8개 발표 2002년");
        expect(text).toContain("명세 FIPS 180-4");
        expect(text).toContain("어떻게 계산하나 채우기 — 끝에 1비트");
        expect(text).toContain("같은 계열 SHA-224 SHA-384 SHA-512 SHA-512/224 SHA-512/256");
        // On already: its box is ticked.
        expect(html).toMatch(/<input type="checkbox" checked[^>]*>\s*계산에 쓰기/);
        expect(html).toContain('aria-current="page"');
    });

    it("gives a sponge its rate and capacity, and a CRC its model in place of a state", async () => {
        expect((await explained(explanations("sha3-256"))).text).toContain("비율 · 용량 1088비트 · 512비트");
        const crc = (await explained(explanations("crc32"), "en")).text;
        expect(crc).toContain(
            "Polynomial 0x04C11DB7 Initial value 0xFFFFFFFF Bit order Least significant first (reflected) Final XOR 0xFFFFFFFF",
        );
        expect(crc).toContain("Block One byte at a time");
        expect(crc).not.toContain("State");
    });

    it("counts rounds of steps where an algorithm has them", async () => {
        expect((await explained(explanations("md5"))).text).toContain("라운드 4라운드 × 16단계");
        expect((await explained(explanations("sha1"), "en")).text).toContain("Rounds 4 rounds × 20 steps");
    });

    it("marks an algorithm weak against collisions, and one with no HMAC", async () => {
        expect((await explained(explanations("md5"))).text).toContain("충돌 공격에 약함");
        expect((await explained(explanations("shake128"))).text).toContain("HMAC 없음");
    });

    it("draws every algorithm's page whole, in each language written", async () => {
        for (const language of ["ko", "en"] as const) {
            for (const each of ALGORITHMS) {
                const { text } = await explained(explanations(each.id), language);
                expect(text, `${language} ${each.id}`).not.toMatch(/undefined|\{\w+\}/);
                expect(text, `${language} ${each.id}`).toContain(each.name);
            }
        }
    });
});
