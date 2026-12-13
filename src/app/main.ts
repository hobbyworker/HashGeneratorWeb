// The module a page loads: it defines <hash-generator>, once — a page may load it twice.

import { defineHashGenerator, HashGeneratorElement } from "./element";

defineHashGenerator();

export { HashGeneratorElement };
