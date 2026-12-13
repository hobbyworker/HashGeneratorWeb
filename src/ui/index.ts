// The interface: Svelte components that draw the presentation's state, and the words they draw it in.

export { fileSize, fill, isolated, listOf } from "./format";
export type { AppButtonRowItem, AppFooter, PartProps } from "./props";
export { showApp, type AppParts, type LanguageSource } from "./show";
export { Words, type WordKey } from "./words.svelte";
