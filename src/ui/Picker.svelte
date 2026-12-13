<!--
    The algorithms to turn on or off, in their three kinds, in a dialog over the page: Esc, a press outside it or ✕
    closes it. Each change is the model's at once — there is nothing to confirm. Each line's ⓘ closes it and opens that
    algorithm's explanation.
-->
<script lang="ts">
    import { KINDS, type AlgorithmId, type AlgorithmKind, type Choice, type HashModel } from "$presentation";
    import { KIND_TITLE } from "./kinds";
    import type { WordKey, Words } from "./words.svelte";

    let { model, words, explain }: { model: HashModel<File>; words: Words; explain: (id: AlgorithmId) => void } =
        $props();

    const view = $derived($model);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    let dialog: HTMLDialogElement | undefined = $state();

    const ofKind = (kind: AlgorithmKind): Choice[] => view.choices.filter((each) => each.kind === kind);

    export function open(): void {
        dialog?.showModal();
    }

    function close(): void {
        dialog?.close();
    }

    function explained(id: AlgorithmId): void {
        close();
        explain(id);
    }

    /** A press on the backdrop — outside the dialog's box — closes it. */
    function pressed(event: MouseEvent & { currentTarget: HTMLDialogElement }): void {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        const inside =
            event.clientX >= box.left &&
            event.clientX <= box.right &&
            event.clientY >= box.top &&
            event.clientY <= box.bottom;
        if (!inside) close();
    }
</script>

<dialog bind:this={dialog} class="picker" aria-labelledby="hg-picker-title" onclick={pressed}>
    <div class="top">
        <h2 id="hg-picker-title">{t("pickerTitle")}</h2>
        <button type="button" class="icon-button" aria-label={t("close")} title={t("close")} onclick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
            </svg>
        </button>
    </div>
    <div class="groups">
        {#each KINDS as kind (kind)}
            <fieldset>
                <legend>{t(KIND_TITLE[kind])}</legend>
                {#each ofKind(kind) as choice (choice.id)}
                    <div class="line">
                        <label class="choice">
                            <input
                                type="checkbox"
                                checked={choice.on}
                                disabled={choice.last}
                                onchange={(event) => model.toggle(choice.id, event.currentTarget.checked)}
                            />
                            <span class="name">{choice.name}</span>
                            <span class="bits">{t("bits", { bits: choice.bits })}</span>
                            {#if choice.broken}
                                <span class="badge caution" title={t("brokenHint")}>{t("broken")}</span>
                            {/if}
                            {#if choice.noHmac}
                                <span class="badge">{t("noHmac")}</span>
                            {/if}
                        </label>
                        <button
                            type="button"
                            class="icon-button info"
                            aria-label={t("explainName", { name: choice.name })}
                            title={t("explainName", { name: choice.name })}
                            onclick={() => explained(choice.id)}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <path
                                    d="M12 11v6M12 7.5v.5"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                />
                            </svg>
                        </button>
                    </div>
                {/each}
            </fieldset>
        {/each}
    </div>
    <div class="bottom">
        <button type="button" onclick={() => model.resetAlgorithms()}>{t("defaults")}</button>
        <button type="button" onclick={close}>{t("close")}</button>
    </div>
</dialog>

<style>
    .picker {
        box-sizing: border-box;
        width: min(560px, calc(100vw - 2rem));
        max-height: calc(100dvh - 2rem);
        padding: 0;
        border: 1px solid var(--hg-line);
        border-radius: 14px;
        background: var(--hg-raised);
        color: var(--hg-fg);
        box-shadow: var(--hg-shadow-raised);
        text-align: start;
        line-height: 1.5;
    }

    .picker[open] {
        display: flex;
        flex-direction: column;
    }

    .picker::backdrop {
        background: rgb(0 0 0 / 0.35);
    }

    .top,
    .bottom {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 16px;
    }

    .top {
        justify-content: space-between;
        border-block-end: 1px solid var(--hg-line);
    }

    .bottom {
        justify-content: flex-end;
        flex-wrap: wrap;
        border-block-start: 1px solid var(--hg-line);
    }

    h2 {
        margin: 0;
        font-size: 1.1em;
    }

    .groups {
        overflow: auto;
        padding: 4px 16px 12px;
    }

    fieldset {
        margin: 8px 0 0;
        padding: 0;
        border: 0;
    }

    legend {
        padding: 0;
        margin-block-end: 4px;
        color: var(--hg-dim);
        font-size: 0.9em;
        font-weight: 600;
    }

    .line {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .line + .line {
        border-block-start: 1px solid color-mix(in srgb, var(--hg-line) 50%, transparent);
    }

    .choice {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px 8px;
        padding: 3px 0;
        cursor: pointer;
    }

    .choice input {
        margin: 0;
        accent-color: var(--hg-accent);
    }

    .name {
        font-weight: 600;
    }

    .bits {
        color: var(--hg-dim);
        font-size: 0.9em;
    }

    .badge {
        padding: 0 6px;
        border-radius: 6px;
        border: 1px solid var(--hg-line);
        color: var(--hg-dim);
        font-size: 0.78em;
    }

    .badge.caution {
        border-color: transparent;
        background: var(--hg-caution-tint);
        color: var(--hg-caution);
    }

    button {
        font: inherit;
        color: inherit;
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--hg-line);
        background: var(--hg-field);
        cursor: pointer;
    }

    button.icon-button {
        padding: 0;
        border-radius: 50%;
    }

    /* Smaller than the others: forty of them in a column. */
    button.info {
        width: 28px;
        height: 28px;
        border-color: transparent;
        background: transparent;
        color: var(--hg-dim);
    }

    button.info:hover {
        border-color: var(--hg-line);
        color: var(--hg-accent);
    }

    :focus-visible {
        outline: 2px solid var(--hg-accent);
        outline-offset: 2px;
    }
</style>
