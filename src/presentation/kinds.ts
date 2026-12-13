// The algorithms' kinds in the order their groups are shown — in the list to choose from, in the explanations' list and
// on the page about hashes in general. It is the order the algorithms themselves are in.

import { ALGORITHMS, type AlgorithmKind } from "$domain";

export const KINDS: readonly AlgorithmKind[] = [...new Set(ALGORITHMS.map((each) => each.kind))];
