// The hashing worker's entry: the page never stops while a large file is hashed. Built as a piece of its own, the
// hashing library inside it, imported by nothing. A project of its own (tsconfig.worker.json), in the worker's library:
// `self` is the worker's scope, and a page's document does not compile here.

import { serveHashing } from "./hashing-protocol";

serveHashing(self, () => new Promise((resolve) => setTimeout(resolve, 0)));
