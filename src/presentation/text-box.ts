// How long a text the text box shows. Laying a text out takes a browser time that grows with it, and more for
// right-to-left writing or one long paragraph: two million Arabic letters pasted into a box hold Chrome for seconds.
// A longer text is held aside — the box gives way to a card with its size, as it does to a file — and hashed all
// the same.

/** The longest text the box shows. */
export const BOX_HOLDS_UP_TO = 50_000;

/** The text box shows `text`: it is not too long to lay out. */
export function fitsTheBox(text: string): boolean {
    return text.length <= BOX_HOLDS_UP_TO;
}
