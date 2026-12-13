// The domain: what a hash generator is — the algorithms, how a text becomes bytes, how a value is written and how a
// pasted one is read and compared — with the ports it needs from outside (the hashing itself among them).

export {
    ALGORITHMS,
    algorithm,
    DEFAULT_ALGORITHMS,
    inOrder,
    isAlgorithmId,
    labelKey,
    labelled,
    type Algorithm,
    type AlgorithmId,
    type AlgorithmKind,
} from "./algorithms";
export { judge, readExpected, type Expected, type Verdict } from "./expected";
export {
    FACTS,
    factsOf,
    FAMILY_NAMES,
    membersOf,
    type CrcModel,
    type Facts,
    type FamilyId,
    type Structure,
} from "./facts";
export {
    computable,
    hashRequest,
    Hashing,
    type HashFailure,
    type Hasher,
    type HashJob,
    type HashOutcome,
    type HashRequest,
    type HashSettings,
    type Input,
    type Progress,
} from "./hashing";
export { base64, fromBase64, fromHex, hex, PLAIN_NOTATION, written, type Notation } from "./notation";
export { DEFAULT_PREFERENCES, Keeping, type Preferences, type PreferencesStore } from "./preferences";
export { textBytes, textSize, utf8, type LineEnding } from "./text";
