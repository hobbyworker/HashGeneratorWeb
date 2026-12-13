// What happened, for a page that counts it — the events the hash generator sends out. Kinds and numbers, never a text,
// a file's name, a value or a key.

import type { AlgorithmId } from "$domain";

/** The tabs: the hash generator (the first, with nothing in the address) and the algorithms explained. */
export type Tab = "hash" | "algorithms";

/** Where an explanation was opened from. */
export type ExplainPlacement = "picker" | "row" | "list";

/** How big a hashed file was, roughly. */
export type SizeClass = "under_1mb" | "under_100mb" | "under_1gb" | "1gb_or_more";

/** An option of how values are written or a text is read. */
export type OptionName = "uppercase" | "base64" | "crlf";

/** What comparing said, as counted. */
export type VerifyResult = "match" | "mismatch" | "not_computed" | "no_hmac" | "unknown_length" | "unreadable";

/** A yes or no, as counted. */
export type Flag = "true" | "false";

/**
 * What happened, for a page that counts it. `type` says what; the other keys are plain values, ready to be counted —
 * kinds and numbers, never a text, a file's name, a value or a key.
 */
export type HashEvent =
    /**
     * Values were shown: for a text once it stayed the same a moment, for a file at once. The same input is not counted
     * twice in a row, and an input that shows no value is not counted.
     */
    | { readonly type: "hash"; readonly method: "text"; readonly count: number; readonly hmac: Flag }
    | {
          readonly type: "hash";
          readonly method: "file";
          readonly count: number;
          readonly hmac: Flag;
          readonly size: SizeClass;
      }
    /** A value — or all of them — was copied. */
    | { readonly type: "copy"; readonly algorithm: AlgorithmId | "all" }
    /** What comparing said, once the pasted value stayed the same a moment and the hashing was done. */
    | { readonly type: "verify"; readonly result: "match"; readonly algorithm: AlgorithmId }
    | { readonly type: "verify"; readonly result: Exclude<VerifyResult, "match"> }
    /** An algorithm was turned on or off, one at a time; `count` is how many are on after. Back to the first ones is not counted. */
    | {
          readonly type: "algorithm";
          readonly algorithm: AlgorithmId;
          readonly action: "on" | "off";
          readonly count: number;
      }
    | { readonly type: "option"; readonly option: OptionName; readonly checked: Flag }
    /** Hashing was stopped. */
    | { readonly type: "cancel"; readonly method: "text" | "file" }
    /** A tab was chosen in the row of tabs. */
    | { readonly type: "tab"; readonly tab: Tab }
    /** An algorithm's explanation was opened: from the picker, a row of values, or the explanations' own list. */
    | { readonly type: "explain"; readonly algorithm: AlgorithmId; readonly placement: ExplainPlacement };
