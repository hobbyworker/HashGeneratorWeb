// The data layer: the domain's ports in the browser — the hashing (hash-wasm, and the algorithms it lacks written here)
// in a worker, files read in pieces, storage.

export type { Digester } from "./digester";
export { createDigester, createHmac } from "./digesters";
export { serveHashing, type FromWorker, type ToWorker, type WorkerScope } from "./hashing-protocol";
export { blobPieces, bytePieces, PIECE, runJob, type JobResult, type Pieces } from "./job";
export { spawnHashWorker, WorkerHasher, type HashWorker } from "./worker-hasher";
export { BUILD_VERSION } from "./build";
export {
    LocalPreferences,
    PREFERENCES_KEY,
    readPreferences,
    writePreferences,
    type KeyValues,
    type StorageEvents,
} from "./preferences-store";
export { BrowserClipboard, type TextClipboard } from "./clipboard";
export { observeLanguage, PageLanguage, type LanguagePage, type LanguageReading } from "./page-language";
export { BrowserTimers } from "./timers";
export { BrowserAddress, type PageHistory, type PageLocation, type WrittenPlace } from "./address";
