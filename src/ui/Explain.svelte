<!--
    The algorithms explained: the list of every algorithm in its kind — a list beside the page when there is room, a
    drop-down above it when not — and the page of the one chosen, or, with none, what a hash is and which to choose.
    What the page shows is the tabs model's; the words are the language's explanations, loaded with the tab.
-->
<script lang="ts">
    import {
        KINDS,
        type AlgorithmKind,
        type AlgorithmPage,
        type HashModel,
        type ListEntry,
        type TabsModel,
    } from "$presentation";
    import Diagram from "./Diagram.svelte";
    import type { Explanation } from "./explain/en";
    import { fill } from "./format";
    import { KIND_TITLE } from "./kinds";
    import type { WordKey, Words } from "./words.svelte";

    let {
        model,
        tabs,
        words,
        explained,
    }: { model: HashModel<File>; tabs: TabsModel; words: Words; explained: Explanation } = $props();

    const view = $derived($tabs);
    const hashView = $derived($model);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const labels = $derived(explained.labels);

    const ofKind = (kind: AlgorithmKind): ListEntry[] => view.list.filter((each) => each.kind === kind);
    const choiceOf = (page: AlgorithmPage) => hashView.choices.find((each) => each.id === page.id);
    const hex = (digits: string) => `0x${digits}`;

    function chosen(value: string): void {
        const entry = view.list.find((each) => each.id === value);
        if (entry) tabs.explain(entry.id, "list");
        else tabs.overview();
    }
</script>

<div class="explain">
    <nav class="list" aria-label={labels.list}>
        <button
            type="button"
            class="entry"
            aria-current={view.page === null ? "page" : undefined}
            onclick={() => tabs.overview()}
        >
            {explained.overview.title}
        </button>
        {#each KINDS as kind (kind)}
            <p class="group">{t(KIND_TITLE[kind])}</p>
            <ul>
                {#each ofKind(kind) as entry (entry.id)}
                    <li>
                        <button
                            type="button"
                            class="entry"
                            aria-current={entry.current ? "page" : undefined}
                            onclick={() => tabs.explain(entry.id, "list")}
                        >
                            {entry.name}
                        </button>
                    </li>
                {/each}
            </ul>
        {/each}
    </nav>

    <select
        class="narrow"
        aria-label={labels.list}
        value={view.page?.id ?? ""}
        onchange={(event) => chosen(event.currentTarget.value)}
    >
        <option value="">{explained.overview.title}</option>
        {#each KINDS as kind (kind)}
            <optgroup label={t(KIND_TITLE[kind])}>
                {#each ofKind(kind) as entry (entry.id)}
                    <option value={entry.id}>{entry.name}</option>
                {/each}
            </optgroup>
        {/each}
    </select>

    <article class="page">
        {#if view.page}
            {@const page = view.page}
            {@const facts = page.facts}
            {@const family = explained.families[facts.family]}
            {@const note = explained.notes[page.id as keyof Explanation["notes"]]}
            {@const choice = choiceOf(page)}
            <header>
                <h2>{page.name}</h2>
                <p class="kind">
                    {fill(labels.kindOf, {
                        kind: t(KIND_TITLE[page.kind]),
                        bits: t("bits", { bits: page.bits }),
                        family: page.familyName,
                    })}
                </p>
                <div class="marks">
                    {#if page.broken}
                        <span class="badge caution" title={t("brokenHint")}>{t("broken")}</span>
                    {/if}
                    {#if !page.hmac}
                        <span class="badge">{t("noHmac")}</span>
                    {/if}
                    {#if choice}
                        <label class="check">
                            <input
                                type="checkbox"
                                checked={choice.on}
                                disabled={choice.last}
                                onchange={(event) => model.toggle(page.id, event.currentTarget.checked)}
                            />
                            {labels.useIt}
                        </label>
                    {/if}
                </div>
            </header>
            <p>{family.summary}</p>
            {#if note}
                <p class="note">{note}</p>
            {/if}
            <dl class="facts">
                <div>
                    <dt>{labels.structure}</dt>
                    <dd>{explained.structures[facts.structure].name}</dd>
                </div>
                {#if facts.capacity !== null && facts.block !== null}
                    <div>
                        <dt>{labels.rateCapacity}</dt>
                        <dd>{fill(labels.rateCapacityValue, { rate: facts.block, capacity: facts.capacity })}</dd>
                    </div>
                {:else}
                    <div>
                        <dt>{labels.block}</dt>
                        <dd>
                            {facts.block === null
                                ? labels.byteAtATime
                                : fill(labels.blockValue, { bits: facts.block, bytes: facts.block / 8 })}
                        </dd>
                    </div>
                {/if}
                {#if facts.rounds !== null}
                    <div>
                        <dt>{labels.rounds}</dt>
                        <dd>
                            {facts.steps === null
                                ? fill(labels.roundsValue, { rounds: facts.rounds })
                                : fill(labels.roundsSteps, { rounds: facts.rounds, steps: facts.steps })}
                        </dd>
                    </div>
                {/if}
                {#if facts.crc}
                    <div>
                        <dt>{labels.polynomial}</dt>
                        <dd><code dir="ltr">{hex(facts.crc.poly)}</code></dd>
                    </div>
                    <div>
                        <dt>{labels.init}</dt>
                        <dd><code dir="ltr">{hex(facts.crc.init)}</code></dd>
                    </div>
                    <div>
                        <dt>{labels.bitOrder}</dt>
                        <dd>{facts.crc.reflected ? labels.reflected : labels.notReflected}</dd>
                    </div>
                    <div>
                        <dt>{labels.xorout}</dt>
                        <dd><code dir="ltr">{hex(facts.crc.xorout)}</code></dd>
                    </div>
                {:else}
                    <div>
                        <dt>{labels.state}</dt>
                        <dd>{fill(labels.stateValue, { words: facts.words, bits: facts.word })}</dd>
                    </div>
                {/if}
                {#if facts.year !== null}
                    <div>
                        <dt>{labels.published}</dt>
                        <dd>{fill(labels.year, { year: facts.year })}</dd>
                    </div>
                {/if}
                <div>
                    <dt>{labels.by}</dt>
                    <dd>{family.by}</dd>
                </div>
                {#if facts.standard !== null}
                    <div>
                        <dt>{labels.standard}</dt>
                        <dd dir="ltr">{facts.standard}</dd>
                    </div>
                {/if}
            </dl>
            <Diagram structure={facts.structure} caption={explained.structures[facts.structure].caption} />
            <h3>{labels.howItWorks}</h3>
            <ol class="steps">
                {#each family.steps as step, index (index)}
                    <li><strong>{step.title}</strong> — {step.text}</li>
                {/each}
            </ol>
            <h3>{labels.security}</h3>
            <p>{family.security}</p>
            <h3>{labels.uses}</h3>
            <p>{family.uses}</p>
            {#if page.siblings.length > 0}
                <h3>{labels.family}</h3>
                <div class="chips">
                    {#each page.siblings as sibling (sibling.id)}
                        <button type="button" class="chip" onclick={() => tabs.explain(sibling.id, "list")}>
                            {sibling.name}
                        </button>
                    {/each}
                </div>
            {/if}
        {:else}
            {@const overview = explained.overview}
            <h2>{overview.title}</h2>
            {#each overview.intro as paragraph, index (index)}
                <p>{paragraph}</p>
            {/each}
            <h3>{overview.kindsTitle}</h3>
            <dl class="kinds">
                {#each KINDS as kind (kind)}
                    <div>
                        <dt>{t(KIND_TITLE[kind])}</dt>
                        <dd>{overview.kinds[kind]}</dd>
                    </div>
                {/each}
            </dl>
            <h3>{overview.adviceTitle}</h3>
            <ul class="advice">
                {#each view.advice as advice (advice.id)}
                    <li>
                        <strong>{overview.advice[advice.id].title}</strong>
                        <span>{overview.advice[advice.id].text}</span>
                        {#if advice.algorithms.length > 0}
                            <span class="chips">
                                {#each advice.algorithms as each (each.id)}
                                    <button type="button" class="chip" onclick={() => tabs.explain(each.id, "list")}>
                                        {each.name}
                                    </button>
                                {/each}
                            </span>
                        {/if}
                    </li>
                {/each}
            </ul>
        {/if}
    </article>
</div>

<style>
    .explain {
        display: grid;
        grid-template-columns: minmax(10em, 13em) minmax(0, 1fr);
        align-items: start;
        gap: 20px;
    }

    button {
        font: inherit;
        color: inherit;
        cursor: pointer;
    }

    .list {
        display: grid;
        gap: 2px;
    }

    .list ul {
        display: grid;
        gap: 1px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .group {
        margin: 10px 0 2px;
        padding-inline: 8px;
        color: var(--hg-dim);
        font-size: 0.82em;
        font-weight: 600;
    }

    .entry {
        box-sizing: border-box;
        width: 100%;
        padding: 3px 8px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        text-align: start;
        font-size: 0.94em;
    }

    .entry:hover {
        background: var(--hg-tint);
    }

    .entry[aria-current="page"] {
        background: color-mix(in srgb, var(--hg-accent) 14%, transparent);
        color: var(--hg-accent);
        font-weight: 600;
    }

    .narrow {
        display: none;
        box-sizing: border-box;
        width: 100%;
        padding: 7px 10px;
        border: 1px solid var(--hg-line);
        border-radius: 8px;
        background: var(--hg-field);
        color: inherit;
        font: inherit;
    }

    .page {
        display: grid;
        gap: 10px;
        min-width: 0;
    }

    .page p {
        margin: 0;
    }

    header {
        display: grid;
        gap: 4px;
    }

    h2,
    h3 {
        margin: 0;
        line-height: 1.3;
    }

    h2 {
        font-size: 1.35em;
    }

    h3 {
        margin-block-start: 8px;
        font-size: 1.05em;
    }

    .kind {
        color: var(--hg-dim);
    }

    .marks {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 12px;
    }

    .badge {
        padding: 0 6px;
        border-radius: 6px;
        border: 1px solid var(--hg-line);
        color: var(--hg-dim);
        font-size: 0.85em;
    }

    .badge.caution {
        border-color: transparent;
        background: var(--hg-caution-tint);
        color: var(--hg-caution);
    }

    .note {
        padding: 8px 12px;
        border-inline-start: 3px solid var(--hg-accent);
        border-radius: 4px;
        background: var(--hg-tint);
    }

    .facts,
    .kinds {
        display: grid;
        margin: 0;
        border: 1px solid var(--hg-line);
        border-radius: 10px;
        overflow: hidden;
    }

    .facts > div,
    .kinds > div {
        display: grid;
        grid-template-columns: minmax(7em, 11em) minmax(0, 1fr);
        gap: 12px;
        padding: 6px 12px;
    }

    .facts > div + div,
    .kinds > div + div {
        border-block-start: 1px solid var(--hg-line);
    }

    dt {
        color: var(--hg-dim);
    }

    .kinds dt {
        color: inherit;
        font-weight: 600;
    }

    dd {
        margin: 0;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        font-size: 0.95em;
    }

    .steps {
        display: grid;
        gap: 6px;
        margin: 0;
        padding-inline-start: 1.5em;
    }

    .advice {
        display: grid;
        gap: 10px;
        margin: 0;
        padding-inline-start: 1.2em;
    }

    .advice li > strong {
        display: block;
    }

    .chips {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 6px;
        vertical-align: middle;
    }

    .advice .chips {
        margin-inline-start: 4px;
    }

    .chip {
        padding: 1px 10px;
        border: 1px solid var(--hg-accent);
        border-radius: 999px;
        background: transparent;
        color: var(--hg-accent);
        font-size: 0.92em;
    }

    .chip:hover {
        background: color-mix(in srgb, var(--hg-accent) 10%, transparent);
    }

    /* Narrow: the drop-down above the page in place of the list beside it, and each fact's name above its value. */
    @container (width < 600px) {
        .explain {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
        }

        .list {
            display: none;
        }

        .narrow {
            display: block;
        }
    }

    @container (width < 400px) {
        .facts > div,
        .kinds > div {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
        }
    }
</style>
