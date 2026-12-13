// The word that titles each kind of algorithm — over its group in the list to choose from and in the explanations' list,
// and on an algorithm's page.

import type { AlgorithmKind } from "$presentation";
import type { WordKey } from "./words.svelte";

export const KIND_TITLE: Readonly<Record<AlgorithmKind, WordKey>> = {
    cryptographic: "groupCryptographic",
    checksum: "groupChecksum",
    fast: "groupFast",
};
