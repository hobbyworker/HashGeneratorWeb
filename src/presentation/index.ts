// The page's state and the values the interface draws — no words, no DOM. The interface imports this alone, so the
// domain's types it needs are passed on from here.

export {
    HashModel,
    sizeClass,
    type Check,
    type Choice,
    type FileFacts,
    type HashView,
    type Phase,
    type Row,
    type RowState,
} from "./hash-model";
export type { ExplainPlacement, Flag, HashEvent, OptionName, SizeClass, Tab, VerifyResult } from "./events";
export { readPlace, writtenPlace, type Place } from "./address";
export {
    TabsModel,
    type Advice,
    type AdviceId,
    type AlgorithmPage,
    type ListEntry,
    type Named,
    type TabsView,
} from "./tabs-model";
export {
    intlLocale,
    isRightToLeft,
    languageOf,
    LANGUAGES,
    pickLanguage,
    type Language,
    type PageReading,
} from "./language";
export { textDirection, type TextDirection } from "./direction";
export { BOX_HOLDS_UP_TO, fitsTheBox } from "./text-box";
export { KINDS } from "./kinds";
export type { Address, AddressPlace, Clipboard, Timers } from "./ports";
export type {
    AlgorithmId,
    AlgorithmKind,
    CrcModel,
    Facts,
    FamilyId,
    HashFailure,
    LineEnding,
    Notation,
    Structure,
} from "$domain";
