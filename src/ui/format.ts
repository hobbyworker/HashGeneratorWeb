// How values go into the words: placeholders filled, a file's size, names in a list — in the language shown. Pure, so
// the tests read them.

/** `text` with each `{name}` replaced by `values[name]`; a placeholder without a value stays as written. */
export function fill(text: string, values: Readonly<Record<string, string | number>> = {}): string {
    return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
        const value = values[name];
        return value === undefined ? placeholder : String(value);
    });
}

/** The units a size is written in, each a thousand times the one before — as the systems' file browsers count. */
const UNITS = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"] as const;

/** `bytes` as a short size in `locale` — "512 bytes", "4.2 GB". */
export function fileSize(bytes: number, locale: string): string {
    let unit = 0;
    let size = bytes;
    while (size >= 1000 && unit < UNITS.length - 1) {
        size /= 1000;
        unit += 1;
    }
    return new Intl.NumberFormat(locale, {
        style: "unit",
        unit: UNITS[unit],
        unitDisplay: unit === 0 ? "long" : "short",
        maximumFractionDigits: unit === 0 || size >= 100 ? 0 : 1,
    }).format(size);
}

/** `names` as one list in `locale`: "A, B and C" (`and`) or "A, B or C" (`or`). */
export function listOf(names: readonly string[], locale: string, kind: "and" | "or"): string {
    return new Intl.ListFormat(locale, { type: kind === "and" ? "conjunction" : "disjunction" }).format(names);
}

/** First-strong isolate and its pop: a value set into a right-to-left sentence keeps its own direction. */
const FSI = String.fromCharCode(0x2068);
const PDI = String.fromCharCode(0x2069);

/** `value` isolated for a sentence written right to left; as it is for one written left to right. */
export function isolated(value: string, rightToLeft: boolean): string {
    return rightToLeft ? `${FSI}${value}${PDI}` : value;
}
