// The composition root — the one file that knows every layer. It only wires: the browser's side (data) behind the
// domain's ports and the presentation's, handed to the presentation's model, which the interface draws.

import { Hashing, Keeping } from "$domain";
import {
    BrowserAddress,
    BrowserClipboard,
    BrowserTimers,
    BUILD_VERSION,
    LocalPreferences,
    observeLanguage,
    PageLanguage,
    spawnHashWorker,
    WorkerHasher,
} from "$data";
import { HashModel, TabsModel } from "$presentation";
import { showApp, type AppButtonRowItem, type AppFooter } from "$ui";
import { EVENT } from "./names";

/** The parts a build of its own adds. */
export interface Slots {
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Puts the hash generator together in `root` for the element `host`, and gives back what takes it apart. */
export const compose = (root: ShadowRoot, host: HTMLElement, slots: Slots): (() => void) =>
    showApp(root, {
        model: new HashModel(
            new Hashing<File>(new WorkerHasher(spawnHashWorker)),
            new Keeping(new LocalPreferences(() => localStorage, window, BUILD_VERSION)),
            new BrowserClipboard(navigator.clipboard),
            new BrowserTimers(),
        ),
        tabs: new TabsModel(new BrowserAddress(location, history)),
        page: new PageLanguage({
            host,
            root: document.documentElement,
            languages: navigator.languages,
            observe: observeLanguage,
        }),
        send: (detail) => host.dispatchEvent(new CustomEvent(EVENT, { detail, bubbles: true, composed: true })),
        ...slots,
    });
