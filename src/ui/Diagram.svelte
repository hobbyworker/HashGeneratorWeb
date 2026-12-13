<!--
    How an algorithm is built, drawn: blocks and the function they go through, in symbols only (M₁, f, IV, H, ⊕) — the
    same in every language, so the drawing is left to right in every one; the caption under it says it in words.
-->
<script lang="ts">
    import type { Structure } from "$presentation";

    let { structure, caption }: { structure: Structure; caption: string } = $props();

    /** A column of a chain: its block, and below it the function — or, for "…", neither. */
    interface Column {
        readonly block: string | null;
        readonly counter?: string;
    }

    const CHAINS: Partial<Record<Structure, { start: string; columns: readonly Column[] }>> = {
        iterated: {
            start: "0",
            columns: [{ block: "M₁" }, { block: "M₂" }, { block: null }, { block: "Mₙ" }, { block: "C" }],
        },
        "merkle-damgard": {
            start: "IV",
            columns: [{ block: "M₁" }, { block: "M₂" }, { block: null }, { block: "Mₙ‖|M|" }],
        },
        haifa: {
            start: "IV",
            columns: [
                { block: "M₁", counter: "t₁" },
                { block: "M₂", counter: "t₂" },
                { block: null },
                { block: "Mₙ", counter: "tₙ" },
            ],
        },
    };

    const chain = $derived(CHAINS[structure]);
    const STEP = 100;
    const FIRST = 112;
    const columnX = (index: number) => FIRST + index * STEP;
    const marker = $derived(`hg-arrow-${structure}`);
</script>

<figure class="diagram">
    <div class="drawing" dir="ltr">
        {#if chain}
            {@const end = columnX(chain.columns.length - 1) + 54}
            <svg viewBox="0 0 {end + 50} 150" aria-hidden="true">
                <defs>
                    <marker
                        id={marker}
                        viewBox="0 0 8 8"
                        refX="7"
                        refY="4"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                    >
                        <path d="M0 0L8 4L0 8z" class="head" />
                    </marker>
                </defs>
                <rect class="box" x="8" y="86" width="44" height="28" rx="5" />
                <text x="30" y="105">{chain.start}</text>
                {#each chain.columns as column, index (index)}
                    {@const x = columnX(index)}
                    {@const from = index === 0 ? 52 : columnX(index - 1) + (chain.columns[index - 1]!.block ? 18 : 14)}
                    <line
                        class="line"
                        x1={from}
                        y1="100"
                        x2={x - (column.block ? 18 : 14)}
                        y2="100"
                        marker-end={column.block ? `url(#${marker})` : undefined}
                    />
                    {#if column.block}
                        <rect class="box" x={x - 36} y="10" width="72" height="30" rx="5" />
                        <text {x} y="30">{column.block}</text>
                        <line class="line" x1={x} y1="40" x2={x} y2="80" marker-end="url(#{marker})" />
                        <circle class="fn" cx={x} cy="100" r="18" />
                        <text class="fn-text" {x} y="105">f</text>
                        {#if column.counter}
                            <text class="small" {x} y="144">{column.counter}</text>
                            <line class="line" x1={x} y1="132" x2={x} y2="120" marker-end="url(#{marker})" />
                        {/if}
                    {:else}
                        <text {x} y="105">⋯</text>
                    {/if}
                {/each}
                <line class="line" x1={end - 36} y1="100" x2={end} y2="100" marker-end="url(#{marker})" />
                <rect class="box out" x={end + 2} y="86" width="40" height="28" rx="5" />
                <text x={end + 22} y="105">H</text>
            </svg>
        {:else if structure === "sponge"}
            <svg viewBox="0 0 540 150" aria-hidden="true">
                <defs>
                    <marker
                        id={marker}
                        viewBox="0 0 8 8"
                        refX="7"
                        refY="4"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                    >
                        <path d="M0 0L8 4L0 8z" class="head" />
                    </marker>
                </defs>
                <text class="small" x="14" y="79">r</text>
                <text class="small" x="14" y="119">c</text>
                <rect class="box" x="26" y="58" width="22" height="34" rx="3" />
                <rect class="box dim" x="26" y="96" width="22" height="34" rx="3" />
                <text class="small" x="37" y="79">0</text>
                <text class="small" x="37" y="117">0</text>
                <!-- absorbing -->
                <line class="line" x1="48" y1="75" x2="76" y2="75" />
                <line class="line" x1="48" y1="113" x2="108" y2="113" marker-end="url(#{marker})" />
                <text x="88" y="24">M₁</text>
                <line class="line" x1="88" y1="32" x2="88" y2="62" marker-end="url(#{marker})" />
                <circle class="fn" cx="88" cy="75" r="11" />
                <text class="fn-text" x="88" y="80">⊕</text>
                <line class="line" x1="99" y1="75" x2="108" y2="75" marker-end="url(#{marker})" />
                <rect class="fn" x="110" y="58" width="36" height="72" rx="5" />
                <text class="fn-text" x="128" y="99">f</text>
                <line class="line" x1="146" y1="75" x2="174" y2="75" />
                <line class="line" x1="146" y1="113" x2="206" y2="113" marker-end="url(#{marker})" />
                <text x="186" y="24">M₂</text>
                <line class="line" x1="186" y1="32" x2="186" y2="62" marker-end="url(#{marker})" />
                <circle class="fn" cx="186" cy="75" r="11" />
                <text class="fn-text" x="186" y="80">⊕</text>
                <line class="line" x1="197" y1="75" x2="206" y2="75" marker-end="url(#{marker})" />
                <rect class="fn" x="208" y="58" width="36" height="72" rx="5" />
                <text class="fn-text" x="226" y="99">f</text>
                <text x="268" y="80">⋯</text>
                <text x="268" y="118">⋯</text>
                <!-- squeezing -->
                <rect class="fn" x="290" y="58" width="36" height="72" rx="5" />
                <text class="fn-text" x="308" y="99">f</text>
                <line class="line" x1="326" y1="75" x2="392" y2="75" marker-end="url(#{marker})" />
                <line class="line" x1="326" y1="113" x2="392" y2="113" marker-end="url(#{marker})" />
                <line class="line" x1="356" y1="75" x2="356" y2="36" marker-end="url(#{marker})" />
                <rect class="box out" x="334" y="8" width="44" height="26" rx="5" />
                <text x="356" y="26">Z₀</text>
                <rect class="fn" x="394" y="58" width="36" height="72" rx="5" />
                <text class="fn-text" x="412" y="99">f</text>
                <line class="line" x1="430" y1="75" x2="466" y2="75" />
                <line class="line" x1="460" y1="75" x2="460" y2="36" marker-end="url(#{marker})" />
                <rect class="box out" x="438" y="8" width="44" height="26" rx="5" />
                <text x="460" y="26">Z₁</text>
                <text x="500" y="80">⋯</text>
            </svg>
        {:else if structure === "tree"}
            <svg viewBox="0 0 520 150" aria-hidden="true">
                {#each [0, 1, 2, 3] as leaf (leaf)}
                    {@const x = 70 + leaf * 126}
                    {@const parent = leaf < 2 ? 133 : 385}
                    <line class="line" x1={x} y1="110" x2={parent} y2="80" />
                    <rect class="box" x={x - 44} y="110" width="88" height="30" rx="5" />
                    <text {x} y="130">C{["₁", "₂", "₃", "₄"][leaf]}</text>
                {/each}
                {#each [133, 385] as parent (parent)}
                    <line class="line" x1={parent} y1="52" x2="259" y2="36" />
                    <circle class="fn" cx={parent} cy="66" r="15" />
                    <text class="fn-text" x={parent} y="71">f</text>
                {/each}
                <rect class="box out" x="235" y="8" width="48" height="28" rx="5" />
                <text x="259" y="27">H</text>
            </svg>
        {:else if structure === "crc"}
            <svg viewBox="0 0 540 150" aria-hidden="true">
                <defs>
                    <marker
                        id={marker}
                        viewBox="0 0 8 8"
                        refX="7"
                        refY="4"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                    >
                        <path d="M0 0L8 4L0 8z" class="head" />
                    </marker>
                </defs>
                {#each ["1", "0", "1", "1", "0", "0", "1", "0"] as bit, index (index)}
                    <rect class="box" x={120 + index * 40} y="40" width="40" height="34" />
                    <text x={140 + index * 40} y="62">{bit}</text>
                {/each}
                <text x="494" y="62">M</text>
                <line class="line" x1="482" y1="57" x2="444" y2="57" marker-end="url(#{marker})" />
                <line class="line" x1="120" y1="57" x2="84" y2="57" marker-end="url(#{marker})" />
                <circle class="fn" cx="64" cy="57" r="18" />
                <text class="fn-text" x="64" y="62">1?</text>
                <polyline class="line" points="64,75 64,118 280,118" />
                <circle class="fn" cx="280" cy="118" r="12" />
                <text class="fn-text" x="280" y="123">⊕</text>
                <line class="line" x1="280" y1="106" x2="280" y2="78" marker-end="url(#{marker})" />
                <text class="small" x="316" y="123">P</text>
                <text class="small" x="280" y="26">R</text>
            </svg>
        {:else if structure === "sums"}
            <svg viewBox="0 0 520 130" aria-hidden="true">
                <defs>
                    <marker
                        id={marker}
                        viewBox="0 0 8 8"
                        refX="7"
                        refY="4"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                    >
                        <path d="M0 0L8 4L0 8z" class="head" />
                    </marker>
                </defs>
                <rect class="group" x="108" y="26" width="236" height="68" rx="10" />
                <text class="small" x="226" y="18">mod 65521</text>
                <text x="36" y="71">M</text>
                <line class="line" x1="52" y1="66" x2="124" y2="66" marker-end="url(#{marker})" />
                <text class="small" x="88" y="58">+</text>
                <text class="small" x="158" y="42">A₀ = 1</text>
                <rect class="fn" x="126" y="48" width="64" height="36" rx="6" />
                <text class="fn-text" x="158" y="71">A</text>
                <line class="line" x1="190" y1="66" x2="262" y2="66" marker-end="url(#{marker})" />
                <text class="small" x="226" y="58">+</text>
                <text class="small" x="296" y="42">B₀ = 0</text>
                <rect class="fn" x="264" y="48" width="64" height="36" rx="6" />
                <text class="fn-text" x="296" y="71">B</text>
                <line class="line" x1="328" y1="66" x2="376" y2="66" marker-end="url(#{marker})" />
                <polyline class="line" points="158,84 158,112 426,112 426,86" marker-end="url(#{marker})" />
                <rect class="box out" x="378" y="48" width="96" height="36" rx="6" />
                <text x="426" y="71">B‖A</text>
            </svg>
        {:else}
            <svg viewBox="0 0 520 160" aria-hidden="true">
                <defs>
                    <marker
                        id={marker}
                        viewBox="0 0 8 8"
                        refX="7"
                        refY="4"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                    >
                        <path d="M0 0L8 4L0 8z" class="head" />
                    </marker>
                </defs>
                {#each [0, 1, 2, 3] as lane (lane)}
                    {@const x = 100 + lane * 96}
                    <rect class="box" x={x - 48} y="8" width="96" height="28" />
                    <text {x} y="27">m{["₁", "₂", "₃", "₄"][lane]}</text>
                    <line class="line" x1={x} y1="36" x2={x} y2="58" marker-end="url(#{marker})" />
                    <rect class="fn" x={x - 38} y="60" width="76" height="30" rx="5" />
                    <text class="fn-text" {x} y="80">acc{["₁", "₂", "₃", "₄"][lane]}</text>
                    <line class="line" x1={x} y1="90" x2="244" y2="116" />
                {/each}
                <circle class="fn" cx="244" cy="130" r="15" />
                <text class="fn-text" x="244" y="135">+</text>
                <line class="line" x1="259" y1="130" x2="330" y2="130" marker-end="url(#{marker})" />
                <rect class="box out" x="332" y="116" width="40" height="28" rx="5" />
                <text x="352" y="135">H</text>
            </svg>
        {/if}
    </div>
    <figcaption>{caption}</figcaption>
</figure>

<style>
    .diagram {
        display: grid;
        gap: 6px;
        margin: 0;
    }

    .drawing {
        padding: 10px 12px;
        border: 1px solid var(--hg-line);
        border-radius: 10px;
        background: var(--hg-tint);
    }

    svg {
        display: block;
        width: 100%;
        max-width: 560px;
        height: auto;
        margin-inline: auto;
    }

    figcaption {
        color: var(--hg-dim);
        font-size: 0.9em;
    }

    text {
        fill: var(--hg-fg);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        font-size: 14px;
        text-anchor: middle;
    }

    .small {
        fill: var(--hg-dim);
        font-size: 12px;
    }

    .box {
        fill: var(--hg-field);
        stroke: var(--hg-line);
    }

    .box.dim {
        fill: var(--hg-tint);
    }

    .box.out {
        stroke: var(--hg-ok);
    }

    .fn {
        fill: var(--hg-field);
        stroke: var(--hg-accent);
        stroke-width: 1.5;
    }

    .fn-text {
        fill: var(--hg-accent);
        font-weight: 600;
    }

    .line {
        fill: none;
        stroke: var(--hg-dim);
        stroke-width: 1.4;
    }

    .group {
        fill: none;
        stroke: var(--hg-line);
        stroke-dasharray: 4 3;
    }

    .head {
        fill: var(--hg-dim);
    }
</style>
