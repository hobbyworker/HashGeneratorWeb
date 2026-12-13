// One algorithm's hashing, fed piece by piece: what the hashing library's hashers and the algorithms written here both
// are to the rest of the data layer.

export interface Digester {
    /** The block it works in, in bytes — what HMAC pads its key to. */
    readonly blockSize: number;
    update(bytes: Uint8Array): void;
    /** The value of everything given so far. Called once; the digester is spent after. */
    digest(): Uint8Array;
}

/**
 * A hash that works in whole blocks: it keeps what does not fill one until more comes, and gives each full block to
 * `compress` — straight from the input when nothing is kept, so a large piece is not copied.
 */
export abstract class BlockDigester implements Digester {
    readonly blockSize: number;
    protected readonly buffer: Uint8Array;
    protected buffered = 0;
    /** Bytes given so far. A number holds the length of any file exactly (up to 8 PB). */
    protected length = 0;

    constructor(blockSize: number) {
        this.blockSize = blockSize;
        this.buffer = new Uint8Array(blockSize);
    }

    update(bytes: Uint8Array): void {
        const size = this.blockSize;
        let at = 0;
        this.length += bytes.length;
        if (this.buffered) {
            const taken = Math.min(size - this.buffered, bytes.length);
            this.buffer.set(bytes.subarray(0, taken), this.buffered);
            this.buffered += taken;
            at = taken;
            if (this.buffered < size) return;
            this.compress(this.buffer, 0);
            this.buffered = 0;
        }
        for (; at + size <= bytes.length; at += size) this.compress(bytes, at);
        this.buffer.set(bytes.subarray(at), 0);
        this.buffered = bytes.length - at;
    }

    abstract digest(): Uint8Array;

    /** Works the block of `blockSize` bytes at `at` in `bytes` into the state. */
    protected abstract compress(bytes: Uint8Array, at: number): void;
}
