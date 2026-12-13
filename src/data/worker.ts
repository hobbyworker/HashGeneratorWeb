// The hashing worker's entry: the page never stops while a large file is hashed. Built as a piece of its own, the
// hashing library inside it, imported by nothing.

import { serveHashing, type WorkerScope } from "./hashing-protocol";

// The DOM's types know `self` as a window; here it is the worker's scope.
serveHashing(self as unknown as WorkerScope, () => new Promise((resolve) => setTimeout(resolve, 0)));
