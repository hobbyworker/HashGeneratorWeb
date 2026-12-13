<!--
    The hash generator: one input — a text, or a file dropped or chosen in its place — the options, a row of each
    algorithm's value with a button to copy it, and a field to compare a pasted value. It draws what the model holds and
    tells the model what the user did; its words are the language's (words.svelte.ts).
    A build of its own adds a part at the end of the input's row of buttons (`buttonRowItem`) and at the bottom
    (`footer`), drawn in the same colours. Above it all, two tabs: the hash generator and the algorithms explained
    (Explain.svelte), whose words load the first time that tab opens.
-->
<script lang="ts">
    import {
        fitsTheBox,
        textDirection,
        type AlgorithmId,
        type Check,
        type ExplainPlacement,
        type HashFailure,
        type HashModel,
        type Row,
        type Tab,
        type TabsModel,
    } from "$presentation";
    import Explain from "./Explain.svelte";
    import { Explanations } from "./explanations.svelte";
    import { fileSize, isolated, listOf } from "./format";
    import Picker from "./Picker.svelte";
    import type { AppButtonRowItem, AppFooter } from "./props";
    import type { WordKey, Words } from "./words.svelte";

    let {
        model,
        tabs,
        words,
        buttonRowItem: ButtonRowItem = null,
        footer: Footer = null,
    }: {
        model: HashModel<File>;
        tabs: TabsModel;
        words: Words;
        buttonRowItem?: AppButtonRowItem | null;
        footer?: AppFooter | null;
    } = $props();

    // The models are stores: $model is what it holds now.
    const view = $derived($model);
    const tabsView = $derived($tabs);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);

    // What is typed is kept here as it is typed; the model — new with the element, so empty — hears each change.
    let text = $state("");
    // Told to the text box, so that a long text pasted into it does not wait for the browser to find its direction.
    const inputDirection = $derived(textDirection(text));
    let key = $state("");
    let expected = $state("");
    let hmacOpen = $state(false);
    let dragging = $state(false);
    let fileInput: HTMLInputElement | undefined = $state();
    let picker: Picker | undefined = $state();
    let tabList: HTMLElement | undefined = $state();

    const TABS: readonly { tab: Tab; label: WordKey }[] = [
        { tab: "hash", label: "tabHash" },
        { tab: "algorithms", label: "tabAlgorithms" },
    ];

    // The explanations' words, loaded the first time their tab is open — and again when the language changes there.
    const explanations = new Explanations();
    $effect(() => {
        if (tabsView.tab === "algorithms") void explanations.show(words.language);
    });

    /** Arrow keys (the other way round right to left), Home and End move between the tabs — the WAI-ARIA tabs. */
    function tabKey(event: KeyboardEvent, index: number): void {
        const last = TABS.length - 1;
        const forward = words.rightToLeft ? "ArrowLeft" : "ArrowRight";
        const back = words.rightToLeft ? "ArrowRight" : "ArrowLeft";
        const to =
            event.key === forward
                ? (index + 1) % TABS.length
                : event.key === back
                  ? (index + last) % TABS.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : -1;
        if (to < 0) return;
        event.preventDefault();
        tabs.choose(TABS[to]!.tab);
        tabList?.querySelector<HTMLButtonElement>(`#hg-tab-${TABS[to]!.tab}`)?.focus();
    }

    /** Opens an algorithm's explanation; brings the tabs back into view when the page was scrolled past them. */
    function explain(id: AlgorithmId, placement: ExplainPlacement): void {
        tabs.explain(id, placement);
        if (tabList && tabList.getBoundingClientRect().top < 0) tabList.scrollIntoView({ block: "start" });
    }

    const FAILURES: Record<HashFailure, WordKey> = { unreadable: "unreadable", engine: "engine" };

    /** An algorithm's name, by its id. */
    const nameOf = (id: AlgorithmId) => view.choices.find((each) => each.id === id)?.name ?? id;

    /** Names in a list, set apart in a sentence written right to left. */
    const names = (ids: readonly AlgorithmId[], kind: "and" | "or") =>
        isolated(listOf(ids.map(nameOf), words.locale, kind), words.rightToLeft);

    function checkText(check: Check): string {
        switch (check.kind) {
            case "match":
                return t("verifyMatch", { algorithms: names(check.algorithms, "and") });
            case "mismatch":
                return t("verifyMismatch", { algorithms: names(check.algorithms, "and") });
            case "not-computed":
                return t("verifyNotComputed", { algorithms: names(check.algorithms, "or") });
            case "no-hmac":
                return t("verifyNoHmac", { algorithms: names(check.algorithms, "or") });
            case "unknown-length":
                return t("verifyUnknownLength", { bits: check.bits });
            case "unreadable":
                return t("verifyUnreadable");
            case "waiting":
                return t("verifyWaiting");
        }
    }

    const algorithmsLabel = $derived(
        view.rows.length === 1 ? t("algorithmsOne") : t("algorithmsOther", { count: view.rows.length }),
    );

    /** What the row shows in place of a value. */
    function rowNote(row: Row): string {
        if (row.state === "pending") return t("calculating");
        if (row.state === "no-hmac") return t("noHmac");
        return "—";
    }

    function chosen(event: Event & { currentTarget: HTMLInputElement }): void {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = "";
        if (file) model.chooseFile(file);
    }

    /**
     * A file dropped anywhere on the hash generator is hashed — a shortcut for the mouse; the keyboard has Choose a
     * file. Whether a file is taken now is the tabs' to say.
     */
    function dropTarget(target: HTMLElement): () => void {
        const over = (event: DragEvent) => {
            if (!tabsView.takesFile || !event.dataTransfer?.types.includes("Files")) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
            dragging = true;
        };
        const out = (event: DragEvent) => {
            const into = event.relatedTarget;
            if (!(into instanceof Node) || !target.contains(into)) dragging = false;
        };
        const drop = (event: DragEvent) => {
            const file = event.dataTransfer?.files[0];
            dragging = false;
            if (!file || !tabsView.takesFile) return;
            event.preventDefault();
            model.chooseFile(file);
        };
        target.addEventListener("dragover", over);
        target.addEventListener("dragleave", out);
        target.addEventListener("drop", drop);
        return () => {
            target.removeEventListener("dragover", over);
            target.removeEventListener("dragleave", out);
            target.removeEventListener("drop", drop);
        };
    }

    /**
     * A file pasted into the text field hashes the file. A text that would make the field's text too long to lay out
     * goes to the model before the browser lays it out: the field gives way to it.
     */
    function pasted(event: ClipboardEvent): void {
        const file = event.clipboardData?.files[0];
        if (file) {
            event.preventDefault();
            model.chooseFile(file);
            return;
        }
        const field = event.currentTarget as HTMLTextAreaElement;
        const pastedText = event.clipboardData?.getData("text/plain") ?? "";
        const next = field.value.slice(0, field.selectionStart) + pastedText + field.value.slice(field.selectionEnd);
        if (fitsTheBox(next)) return;
        event.preventDefault();
        text = next;
        model.setText(next);
    }

    /** Back to an empty text field. */
    function clearText(): void {
        text = "";
        model.setText("");
    }
</script>

{#if words.ready}
    <section
        class="hg"
        lang={words.language}
        dir={words.rightToLeft ? "rtl" : "ltr"}
        aria-busy={view.phase === "hashing"}
        {@attach dropTarget}
    >
        <div class="tabs" role="tablist" aria-label={t("tabsLabel")} bind:this={tabList}>
            {#each TABS as each, index (each.tab)}
                <button
                    type="button"
                    role="tab"
                    id="hg-tab-{each.tab}"
                    aria-selected={tabsView.tab === each.tab}
                    aria-controls="hg-panel-{each.tab}"
                    tabindex={tabsView.tab === each.tab ? 0 : -1}
                    data-label={t(each.label)}
                    onclick={() => tabs.choose(each.tab)}
                    onkeydown={(event) => tabKey(event, index)}
                >
                    <span>{t(each.label)}</span>
                </button>
            {/each}
        </div>

        <div
            class="panel"
            id="hg-panel-hash"
            role="tabpanel"
            aria-labelledby="hg-tab-hash"
            hidden={tabsView.tab !== "hash"}
        >
            <div class="input" class:dragging>
                {#if view.file}
                    <div class="file">
                        <svg class="file-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 2h8l6 6v14H6z" fill="none" stroke="currentColor" stroke-width="1.6" />
                            <path d="M14 2v6h6" fill="none" stroke="currentColor" stroke-width="1.6" />
                        </svg>
                        <span class="file-name" dir="auto">{view.file.name}</span>
                        <span class="file-size">{fileSize(view.file.size, words.locale)}</span>
                        <button
                            type="button"
                            class="icon-button remove"
                            aria-label={t("removeFile")}
                            title={t("removeFile")}
                            onclick={() => model.clearFile()}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
                            </svg>
                        </button>
                    </div>
                {:else if view.longText}
                    <div class="file long-text">
                        <svg class="file-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 2h8l6 6v14H6z" fill="none" stroke="currentColor" stroke-width="1.6" />
                            <path
                                d="M14 2v6h6M9 12h8M9 15h8M9 18h5"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.6"
                            />
                        </svg>
                        <span class="long-text-facts">
                            <span class="file-name">{t("longText")}</span>
                            <span class="file-size">{fileSize(view.longText.size, words.locale)}</span>
                        </span>
                        <button
                            type="button"
                            class="icon-button remove"
                            aria-label={t("clearText")}
                            title={t("clearText")}
                            onclick={clearText}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
                            </svg>
                        </button>
                    </div>
                {:else}
                    <textarea
                        bind:value={text}
                        oninput={() => model.setText(text)}
                        onpaste={pasted}
                        placeholder={t("inputPlaceholder")}
                        aria-label={t("inputPlaceholder")}
                        rows="5"
                        spellcheck="false"
                        autocomplete="off"
                        dir={inputDirection}></textarea>
                {/if}
                {#if dragging}
                    <div class="drop-hint" aria-hidden="true">{t("dropHint")}</div>
                {/if}
                <div class="buttons">
                    <button type="button" onclick={() => fileInput?.click()}>{t("chooseFile")}</button>
                    {#if view.lineEndingApplies}
                        <label class="check" title={t("crlfHint")}>
                            <input
                                type="checkbox"
                                checked={view.lineEnding === "crlf"}
                                onchange={(event) => model.setLineEnding(event.currentTarget.checked ? "crlf" : "lf")}
                            />
                            {t("crlf")}
                        </label>
                    {/if}
                    {#if ButtonRowItem}<ButtonRowItem language={words.language} />{/if}
                </div>
                <input bind:this={fileInput} type="file" hidden onchange={chosen} />
            </div>

            <details class="hmac" bind:open={hmacOpen}>
                <summary>{t("hmacSummary")}</summary>
                <input
                    type="text"
                    bind:value={key}
                    oninput={() => model.setKey(key)}
                    placeholder={t("hmacPlaceholder")}
                    aria-label={t("hmacSummary")}
                    spellcheck="false"
                    autocomplete="off"
                    dir="auto"
                />
                <p class="quiet">{t("hmacNote")}</p>
            </details>

            <div class="options">
                <label class="check">
                    <input
                        type="checkbox"
                        checked={view.notation.uppercase}
                        disabled={!view.canUppercase}
                        onchange={(event) => model.setUppercase(event.currentTarget.checked)}
                    />
                    {t("uppercase")}
                </label>
                <label class="check">
                    <input
                        type="checkbox"
                        checked={view.notation.base64}
                        onchange={(event) => model.setBase64(event.currentTarget.checked)}
                    />
                    {t("base64")}
                </label>
                <button type="button" class="pick" aria-haspopup="dialog" onclick={() => picker?.open()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M4 6h16M4 12h16M4 18h16"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                    <span class="pick-name">{t("pickerTitle")}</span>
                    <span class="count" dir="ltr" aria-hidden="true">{view.rows.length}/{view.choices.length}</span>
                    <span class="hidden">{algorithmsLabel}</span>
                    <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M6 9l6 6 6-6"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                </button>
                <button type="button" class="copy-all" disabled={!view.canCopyAll} onclick={() => model.copyAll()}>
                    {view.copiedAll ? t("copied") : t("copyAll")}
                </button>
            </div>

            <div class="status" aria-live="polite">
                {#if view.progress !== null}
                    <div class="progress">
                        <progress value={view.progress} max="100"></progress>
                        <span>{t("progress", { percent: view.progress })}</span>
                        {#if view.canCancel}
                            <button type="button" onclick={() => model.cancel()}>{t("cancel")}</button>
                        {/if}
                    </div>
                {:else if view.failure}
                    <p class="notice problem">
                        {t(FAILURES[view.failure])}
                        {#if view.canRetry}
                            <button type="button" onclick={() => model.retry()}>{t("retry")}</button>
                        {/if}
                    </p>
                {:else if view.canRetry}
                    <p class="notice">
                        {t("cancelled")}
                        <button type="button" onclick={() => model.retry()}>{t("retry")}</button>
                    </p>
                {/if}
                {#if view.copyFailed}
                    <p class="notice problem">{t("copyFailed")}</p>
                {/if}
            </div>

            {#if view.phase === "empty"}
                <p class="empty">{t("resultsEmpty")}</p>
            {:else}
                <ul class="rows">
                    {#each view.rows as row (row.id)}
                        <li class="row" class:matched={row.matched}>
                            <div class="head">
                                <button
                                    type="button"
                                    class="name"
                                    title={t("explainName", { name: row.name })}
                                    onclick={() => explain(row.id, "row")}
                                >
                                    {row.name}
                                </button>
                                {#if row.broken}
                                    <span class="badge caution" title={t("brokenHint")}>{t("broken")}</span>
                                {/if}
                                {#if row.matched}
                                    <span class="badge ok">{t("matched")}</span>
                                {/if}
                            </div>
                            {#if row.state === "value" || row.state === "stale"}
                                <code class="value" class:stale={row.state === "stale"} dir="ltr">{row.value}</code>
                            {:else}
                                <span class="value note">{rowNote(row)}</span>
                            {/if}
                            <button
                                type="button"
                                class="icon-button copy"
                                class:copied={row.copied}
                                aria-label={row.copied ? t("copied") : t("copyName", { name: row.name })}
                                title={row.copied ? t("copied") : t("copyName", { name: row.name })}
                                disabled={!row.canCopy}
                                onclick={() => model.copy(row.id)}
                            >
                                {#if row.copied}
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path
                                            d="M5 12.5l4.5 4.5L19 7.5"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2.2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                    </svg>
                                {:else}
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <rect
                                            x="9"
                                            y="9"
                                            width="11"
                                            height="11"
                                            rx="2"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="1.8"
                                        />
                                        <path
                                            d="M5 15V6a2 2 0 0 1 2-2h8"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="1.8"
                                        />
                                    </svg>
                                {/if}
                            </button>
                        </li>
                    {/each}
                    {#if view.more > 0}
                        <li class="more">
                            <button type="button" aria-haspopup="dialog" onclick={() => picker?.open()}>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        d="M12 5v14M5 12h14"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                    />
                                </svg>
                                {t("moreAlgorithms", { count: view.more })}
                            </button>
                        </li>
                    {/if}
                </ul>
            {/if}

            <div class="verify">
                <label for="hg-expected">{t("verifyLabel")}</label>
                <input
                    id="hg-expected"
                    type="text"
                    bind:value={expected}
                    oninput={() => model.setExpected(expected)}
                    placeholder={t("verifyPlaceholder")}
                    spellcheck="false"
                    autocomplete="off"
                    dir="auto"
                />
                {#if view.check}
                    {@const check = view.check}
                    <p
                        class="verdict"
                        class:ok={check.kind === "match"}
                        class:problem={check.kind === "mismatch"}
                        aria-live="polite"
                    >
                        {checkText(check)}
                        {#if view.offered.length > 0}
                            <button type="button" onclick={() => model.turnOn(view.offered)}>{t("turnOn")}</button>
                        {/if}
                    </p>
                {/if}
            </div>
        </div>

        <div
            class="panel"
            id="hg-panel-algorithms"
            role="tabpanel"
            aria-labelledby="hg-tab-algorithms"
            hidden={tabsView.tab !== "algorithms"}
        >
            {#if explanations.table}
                <Explain {model} {tabs} {words} explained={explanations.table} />
            {:else}
                <div class="loading"></div>
            {/if}
        </div>

        {#if Footer}<Footer language={words.language} />{/if}

        <Picker bind:this={picker} {model} {words} explain={(id) => explain(id, "picker")} />
    </section>
{/if}

<style>
    /* Light or dark is the CSS colour scheme the page gives the element — `hash-generator { color-scheme: inherit; }`
       passes the page's on — and else the device's setting. */
    :global(:host) {
        display: block;
        color-scheme: light dark;
    }

    /* The colours, for the hash generator and the parts a build adds (they read the same properties). */
    .hg {
        --hg-fg: light-dark(#1d1d1f, #f5f5f7);
        --hg-dim: light-dark(#6e6e73, #a1a1a6);
        --hg-line: light-dark(#d2d2d7, #424245);
        --hg-tint: light-dark(#f5f5f7, #1c1c1e);
        --hg-raised: light-dark(#ffffff, #2c2c2e);
        --hg-field: light-dark(#ffffff, #1c1c1e);
        --hg-accent: light-dark(#0071e3, #2997ff);
        --hg-ok: light-dark(#1a7f37, #3fb950);
        --hg-ok-tint: light-dark(#e6f4ea, rgb(63 185 80 / 0.14));
        --hg-problem: light-dark(#c42b1c, #ff6b5b);
        --hg-caution: light-dark(#b45309, #ffb340);
        --hg-caution-tint: light-dark(#fff4e0, rgb(255 159 10 / 0.14));
        --hg-shadow-raised: 0 8px 28px light-dark(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.5));
        container-type: inline-size;
        display: grid;
        gap: 12px;
        color: var(--hg-fg);
        font: inherit;
        line-height: 1.6;
        text-align: start;
    }

    /* A browser without light-dark(): the light colours. */
    @supports not (color: light-dark(#000, #fff)) {
        .hg {
            --hg-fg: #1d1d1f;
            --hg-dim: #6e6e73;
            --hg-line: #d2d2d7;
            --hg-tint: #f5f5f7;
            --hg-raised: #ffffff;
            --hg-field: #ffffff;
            --hg-accent: #0071e3;
            --hg-ok: #1a7f37;
            --hg-ok-tint: #e6f4ea;
            --hg-problem: #c42b1c;
            --hg-caution: #b45309;
            --hg-caution-tint: #fff4e0;
            --hg-shadow-raised: 0 8px 28px rgb(0 0 0 / 0.14);
        }
    }

    .hg:lang(ko) {
        word-break: keep-all;
    }

    p {
        margin: 0;
    }

    button,
    input,
    textarea {
        font: inherit;
        color: inherit;
    }

    button {
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--hg-line);
        background: var(--hg-field);
        cursor: pointer;
        white-space: normal;
    }

    button:disabled {
        opacity: 0.5;
        cursor: default;
    }

    :focus-visible {
        outline: 2px solid var(--hg-accent);
        outline-offset: 2px;
    }

    /* A part's round button — the trigger a build's part draws with this class. */
    :global(.icon-button) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 1px solid var(--hg-line);
        border-radius: 50%;
        background: var(--hg-field);
        color: var(--hg-fg);
        cursor: pointer;
    }

    :global(.icon-button svg) {
        width: 16px;
        height: 16px;
    }

    /* This component's own round button — over its plain buttons' padding and corners. */
    .icon-button {
        padding: 0;
        border-radius: 50%;
    }

    /* The two tabs, as the other tools of the blog draw them: each as wide as its name in bold, so choosing one does not
       move the other. */
    .tabs {
        display: flex;
        gap: 4px;
        border-block-end: 1px solid var(--hg-line);
    }

    [role="tab"] {
        display: inline-grid;
        justify-items: center;
        margin-block-end: -1px;
        padding: 8px 16px;
        border: 0;
        border-block-end: 2px solid transparent;
        border-radius: 0;
        background: none;
        color: var(--hg-dim);
    }

    [role="tab"]::after {
        content: attr(data-label);
        height: 0;
        overflow: hidden;
        font-weight: 700;
        visibility: hidden;
    }

    [role="tab"]:hover {
        color: var(--hg-fg);
    }

    [role="tab"][aria-selected="true"] {
        border-block-end-color: var(--hg-accent);
        color: var(--hg-fg);
        font-weight: 700;
    }

    .panel {
        display: grid;
        gap: 12px;
        min-width: 0;
    }

    .panel[hidden] {
        display: none;
    }

    /* The explanations' place while their words load: a moment, and the page does not jump. */
    .loading {
        min-height: 60vh;
    }

    .input {
        position: relative;
        display: grid;
        gap: 10px;
        padding: 12px;
        border: 2px dashed var(--hg-line);
        border-radius: 14px;
        background: var(--hg-tint);
    }

    .input.dragging {
        border-color: var(--hg-accent);
    }

    textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 8.5em;
        padding: 10px 12px;
        border: 1px solid var(--hg-line);
        border-radius: 8px;
        background: var(--hg-field);
        resize: vertical;
    }

    .file {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 8.5em;
        padding: 10px 12px;
        border: 1px solid var(--hg-line);
        border-radius: 8px;
        background: var(--hg-field);
    }

    .file-icon {
        flex: none;
        width: 28px;
        height: 28px;
        color: var(--hg-dim);
    }

    .file-name {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
        font-weight: 600;
    }

    .file-size {
        flex: none;
        color: var(--hg-dim);
        font-size: 0.9em;
    }

    /* A long text's card says why the text is not shown — a sentence, so its size goes under it. */
    .long-text-facts {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
    }

    .drop-hint {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 16px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--hg-tint) 88%, transparent);
        color: var(--hg-accent);
        font-weight: 600;
        text-align: center;
        pointer-events: none;
    }

    .buttons,
    .options {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 14px;
    }

    .check {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
    }

    .check input {
        margin: 0;
        accent-color: var(--hg-accent);
    }

    /* The way to the other algorithms: in the colour of what can be pressed, with how many are on. */
    .pick {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-color: var(--hg-accent);
        color: var(--hg-accent);
        font-weight: 600;
    }

    .pick svg {
        flex: none;
        width: 16px;
        height: 16px;
    }

    .pick-name {
        text-align: start;
    }

    .pick .chevron {
        width: 14px;
        height: 14px;
    }

    .count {
        padding: 0 7px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--hg-accent) 14%, transparent);
        font-size: 0.85em;
        font-variant-numeric: tabular-nums;
    }

    /* Read aloud, not shown. */
    .hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }

    .copy-all {
        margin-inline-start: auto;
    }

    details.hmac {
        padding: 0 4px;
    }

    details.hmac summary {
        cursor: pointer;
        color: var(--hg-dim);
    }

    details.hmac[open] {
        display: grid;
        gap: 6px;
    }

    input[type="text"] {
        box-sizing: border-box;
        width: 100%;
        padding: 7px 10px;
        border: 1px solid var(--hg-line);
        border-radius: 8px;
        background: var(--hg-field);
    }

    .quiet,
    .empty {
        color: var(--hg-dim);
        font-size: 0.9em;
    }

    .empty {
        padding: 18px 4px;
        text-align: center;
    }

    .status {
        display: grid;
        gap: 6px;
    }

    .status:empty {
        display: none;
    }

    .progress {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
    }

    progress {
        flex: 1 1 160px;
        accent-color: var(--hg-accent);
    }

    .notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 12px;
    }

    .problem {
        color: var(--hg-problem);
    }

    .rows {
        display: grid;
        margin: 0;
        padding: 0;
        list-style: none;
        border: 1px solid var(--hg-line);
        border-radius: 12px;
        overflow: hidden;
    }

    .row {
        display: grid;
        grid-template-columns: minmax(7.5em, 12em) 1fr auto;
        align-items: center;
        gap: 4px 12px;
        padding: 8px 12px;
    }

    .rows > li + li {
        border-block-start: 1px solid var(--hg-line);
    }

    .row.matched {
        background: var(--hg-ok-tint);
    }

    .head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px 6px;
    }

    /* An algorithm's name: a way to its explanation, looking like the name it is. */
    .name {
        padding: 0;
        border: 0;
        border-radius: 2px;
        background: none;
        font-weight: 600;
        text-align: start;
        text-decoration: underline dotted var(--hg-dim);
        text-underline-offset: 3px;
    }

    .name:hover {
        color: var(--hg-accent);
        text-decoration-color: currentColor;
    }

    .badge {
        padding: 0 6px;
        border-radius: 6px;
        font-size: 0.78em;
        line-height: 1.6;
        cursor: default;
    }

    .badge.caution {
        background: var(--hg-caution-tint);
        color: var(--hg-caution);
    }

    .badge.ok {
        background: var(--hg-ok);
        color: #fff;
    }

    .value {
        min-width: 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        font-size: 0.92em;
        overflow-wrap: anywhere;
        user-select: all;
    }

    .value.note {
        font-family: inherit;
        color: var(--hg-dim);
        user-select: none;
    }

    .value.stale {
        opacity: 0.55;
    }

    .copy.copied {
        border-color: var(--hg-ok);
        color: var(--hg-ok);
    }

    /* The list's last line: the algorithms not on, a press away. */
    .more button {
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        width: 100%;
        padding: 9px 12px;
        border: 0;
        border-radius: 0;
        background: transparent;
        color: var(--hg-accent);
        text-align: start;
    }

    .more button:hover {
        background: var(--hg-tint);
    }

    /* Inside the list's rounded edge, which cuts off what is drawn outside it. */
    .more button:focus-visible {
        outline-offset: -2px;
    }

    .more svg {
        flex: none;
        width: 16px;
        height: 16px;
    }

    .verify {
        display: grid;
        gap: 6px;
    }

    .verify label {
        font-weight: 600;
    }

    .verdict {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 12px;
        color: var(--hg-dim);
    }

    .verdict.ok {
        color: var(--hg-ok);
        font-weight: 600;
    }

    /* Narrow: the name above, the value and its button below. */
    @container (width < 480px) {
        .row {
            grid-template-columns: 1fr auto;
        }

        .head {
            grid-column: 1 / -1;
        }

        .copy-all {
            margin-inline-start: 0;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .input,
        .value {
            transition:
                border-color 0.15s,
                opacity 0.15s;
        }
    }
</style>
