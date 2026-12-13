import { mount, unmount } from "svelte";
import { pickLanguage, type HashEvent, type HashModel, type PageReading, type TabsModel } from "$presentation";
import App from "./App.svelte";
import type { AppButtonRowItem, AppFooter } from "./props";
import { Words } from "./words.svelte";

/** What says the page's language, and hears it change. */
export interface LanguageSource {
    read(): PageReading;
    watch(run: (reading: PageReading) => void): () => void;
}

/** What the interface is given to draw. */
export interface AppParts {
    readonly model: HashModel<File>;
    readonly tabs: TabsModel;
    readonly page: LanguageSource;
    /** Hears each thing that happened — the element sends it to the page. */
    readonly send: (event: HashEvent) => void;
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Draws the hash generator in `target`, in the page's language, and gives back what takes it all away. */
export function showApp(target: ShadowRoot, parts: AppParts): () => void {
    const words = new Words();
    const follow = (reading: PageReading) => void words.show(pickLanguage(reading));
    follow(parts.page.read());
    const stopFollowing = parts.page.watch(follow);
    const stopSending = parts.model.onEvent(parts.send);
    const stopSendingTabs = parts.tabs.onEvent(parts.send);
    const app = mount(App, {
        target,
        props: {
            model: parts.model,
            tabs: parts.tabs,
            words,
            buttonRowItem: parts.buttonRowItem,
            footer: parts.footer,
        },
    });
    return () => {
        stopFollowing();
        stopSending();
        stopSendingTabs();
        void unmount(app);
        parts.model.dispose();
    };
}
