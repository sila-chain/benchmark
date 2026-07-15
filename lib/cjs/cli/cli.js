"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Must not use `* as yargs`, see https://github.com/yargs/yargs/issues/1131
const yargs_1 = __importDefault(require("yargs"));
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const debug_1 = __importDefault(require("debug"));
const yaml_1 = require("yaml");
const helpers_1 = require("yargs/helpers");
const debug = (0, debug_1.default)("@sila-chain/benchmark/cli");
const options_js_1 = require("./options.js");
const run_js_1 = require("./run.js");
const compare_js_1 = require("./compare.js");
void (0, yargs_1.default)((0, helpers_1.hideBin)(process.argv))
    .env("BENCHMARK")
    .scriptName("benchmark")
    .command({
    command: ["$0 [spec..]", "inspect"],
    describe: "Run benchmarks",
    builder: function (yar) {
        return yar.options({ ...options_js_1.fileCollectionOptions, ...options_js_1.storageOptions, ...options_js_1.benchmarkOptions });
    },
    handler: async (argv) => {
        const cliOpts = { ...argv };
        debug("Executing command run with %O", cliOpts);
        await (0, run_js_1.run)(cliOpts);
    },
})
    .command({
    command: "compare <dirs...>",
    aliases: ["cmp"],
    describe: "Compare multiple benchmark outputs",
    builder: function (yar) {
        return yar.option("dir", { type: "string", array: true, normalize: true, desc: "List of directories to compare" });
    },
    handler: async (argv) => {
        const cliOpts = { ...argv };
        debug("Executing command compare with %O", cliOpts);
        await (0, compare_js_1.compare)(cliOpts);
    },
})
    .config("config", (configPath) => {
    const ext = node_path_1.default.extname(configPath);
    if (ext === ".json") {
        return JSON.parse(node_fs_1.default.readFileSync(configPath, "utf-8"));
    }
    else if (ext === ".yaml" || ext === ".yml") {
        return (0, yaml_1.parse)(node_fs_1.default.readFileSync(configPath, "utf8"));
    }
    throw new Error(`Can not recognized file ${configPath}`);
})
    .parserConfiguration({
    // As of yargs v16.1.0 dot-notation breaks strictOptions()
    // Manually processing options is typesafe tho more verbose
    "dot-notation": false,
    "combine-arrays": true,
    "short-option-groups": false,
    "strip-aliased": true,
})
    .usage(`Benchmark runner to track performance.

  benchmark --local 'test/**/*.perf.ts'
`)
    .epilogue("For more information, check the CLI reference _TBD_")
    // DO NOT USE "h", "v" aliases. Those break the --help functionality
    // .alias("h", "help")
    // .alias("v", "version")
    .recommendCommands()
    .showHelpOnFail(true)
    .fail((msg, err) => {
    if (msg) {
        // Show command help message when no command is provided
        if (msg.includes("Not enough non-option arguments")) {
            // eslint-disable-next-line no-console
            console.log("\n");
        }
    }
    const errorMessage = err ? err.stack || err.message : msg || "Unknown error";
    // eslint-disable-next-line no-console
    console.error(` ✖ ${errorMessage}\n`);
    process.exit(1);
})
    .parse();
//# sourceMappingURL=cli.js.map