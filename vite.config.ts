import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, type Plugin } from "vitest/config";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const read = (path: string) => readFileSync(path, "utf8");
const { version } = JSON.parse(read(at("./package.json"))) as { version: string };

const banner = `/*! HashGeneratorWeb v${version} | MIT License | (c) 2026 hobbyworker | https://github.com/hobbyworker/HashGeneratorWeb
 *  Includes hash-wasm and Svelte (MIT). Third-party licenses: THIRD_PARTY_LICENSES.txt */`;

/** The package a bundled module came from, by its path under node_modules. */
const packageOf = (id: string) => /[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/.exec(id)?.[1];

/**
 * The packages that end up in the bundle, by name, each with the folder it was read from — the module's and the
 * worker's, which is built first (when the module's `new Worker(new URL(…))` is reached).
 */
const bundled = new Map<string, string>();

function collect(name: string): Plugin {
    return {
        name,
        apply: "build",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (output.type !== "chunk") continue;
                for (const id of output.moduleIds) {
                    const found = packageOf(id);
                    if (found && !bundled.has(found)) bundled.set(found, id.slice(0, id.indexOf(found) + found.length));
                }
            }
        },
    };
}

/** The licences of what the bundle carries, written beside it: each package's, and each algorithm's inside hash-wasm. */
function thirdPartyLicenses(): Plugin {
    return {
        name: "hash-generator-third-party-licenses",
        apply: "build",
        generateBundle() {
            const licence = (name: string) => {
                const root = bundled.get(name)!;
                const file = ["LICENSE", "LICENSE.md", "LICENSE.txt", "license", "license.md"]
                    .map((each) => `${root}/${each}`)
                    .find((each) => existsSync(each));
                if (!file) this.error(`No licence file in ${name}`);
                const { version: its } = JSON.parse(read(`${root}/package.json`)) as { version: string };
                return `== ${name} ${its} ==\n\n${read(file)}`;
            };
            if (!bundled.has("hash-wasm"))
                this.error("hash-wasm is not in the bundle: the notices of its algorithms would be wrong");
            this.emitFile({
                type: "asset",
                fileName: "THIRD_PARTY_LICENSES.txt",
                source: [
                    "HashGeneratorWeb bundles the following packages.",
                    ...[...bundled.keys()].sort().map(licence),
                    read(at("./licenses/hash-wasm-algorithms.txt")),
                ].join("\n\n"),
            });
        },
    };
}
// A language's explanations, loaded with the tab, are told apart from its words by name.
const chunkName = (chunk: { facadeModuleId: string | null }) =>
    chunk.facadeModuleId?.includes("/src/ui/explain/")
        ? "hash-generator-explain-[name]-[hash].js"
        : "hash-generator-[name]-[hash].js";

export default defineConfig({
    plugins: [svelte(), collect("hash-generator-packages"), thirdPartyLicenses()],
    // The build's version, which storage writes into what it keeps (src/data/build.ts).
    define: { __HASH_GENERATOR_VERSION__: JSON.stringify(version) },
    // A port of its own; taken, it fails instead of moving.
    server: { port: 5186, strictPort: true },
    // The worker is found beside the module (new URL(…, import.meta.url)), wherever the page serves the module from.
    base: "./",
    resolve: {
        alias: {
            $domain: at("./src/domain/index.ts"),
            $data: at("./src/data/index.ts"),
            $presentation: at("./src/presentation/index.ts"),
            $ui: at("./src/ui/index.ts"),
        },
    },
    build: {
        // One module that defines <hash-generator>, its styles inside — a page loads it and places the element.
        lib: { entry: at("./src/app/main.ts"), formats: ["es"], fileName: () => "hash-generator.js" },
        target: "es2022",
        cssCodeSplit: false,
        // The words of each language but English, and each language's explanations, are chunks beside the module,
        // named from the slug like it.
        // Lib mode leaves an ES bundle unminified; the banner goes on after, or minifying would drop it.
        rolldownOptions: { output: { minify: true, chunkFileNames: chunkName, postBanner: banner } },
    },
    worker: {
        format: "es",
        plugins: () => [collect("hash-generator-worker-packages")],
        rolldownOptions: { output: { minify: true, entryFileNames: "hash-generator-[name]-[hash].js" } },
    },
    test: {
        include: ["tests/**/*.test.ts"],
        environment: "node",
    },
});
