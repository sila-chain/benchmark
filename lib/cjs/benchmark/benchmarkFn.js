"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setBenchmarkOptions = exports.bench = void 0;
exports.setBenchOpts = setBenchOpts;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const runner_1 = require("@vitest/runner");
const utils_1 = require("@vitest/runner/utils");
const globalState_js_1 = require("./globalState.js");
const runBenchmarkFn_js_1 = require("./runBenchmarkFn.js");
const options_js_1 = require("./options.js");
exports.bench = createBenchmarkFunction(function (idOrOpts, fn) {
    const { fn: benchTask, before, beforeEach, ...opts } = coerceToOptsObj(idOrOpts, fn);
    const currentSuite = (0, runner_1.getCurrentSuite)();
    const globalOptions = globalState_js_1.store.getGlobalOptions() ?? {};
    const parentOptions = globalState_js_1.store.getOptions(currentSuite) ?? {};
    const options = (0, options_js_1.getBenchmarkOptionsWithDefaults)({ ...globalOptions, ...parentOptions, ...opts });
    async function handler() {
        // Ensure bench id is unique
        if (globalState_js_1.store.getResult(opts.id) && !opts.skip) {
            throw Error(`test titles must be unique, duplicated: '${opts.id}'`);
        }
        const { result, runsNs } = await (0, runBenchmarkFn_js_1.runBenchFn)({
            ...options,
            fn: benchTask,
            before,
            beforeEach,
        });
        // Store result for:
        // - to persist benchmark data latter
        // - to render with the custom reporter
        globalState_js_1.store.setResult(opts.id, result);
        // Persist full results if requested. dir is created in `beforeAll`
        const benchmarkResultsCsvDir = process.env.BENCHMARK_RESULTS_CSV_DIR;
        if (benchmarkResultsCsvDir) {
            node_fs_1.default.mkdirSync(benchmarkResultsCsvDir, { recursive: true });
            const filename = `${result.id}.csv`;
            const filepath = node_path_1.default.join(benchmarkResultsCsvDir, filename);
            node_fs_1.default.writeFileSync(filepath, runsNs.join("\n"));
        }
    }
    const task = currentSuite.task(opts.id, {
        skip: opts.skip ?? this.skip,
        only: opts.only ?? this.only,
        sequential: true,
        concurrent: false,
        timeout: options.timeoutBench,
        meta: {
            "sila/benchmark": true,
        },
    });
    (0, runner_1.setFn)(task, handler);
    globalState_js_1.store.setOptions(task, opts);
    const cleanup = () => {
        globalState_js_1.store.removeOptions(task);
        // Clear up the assigned handler to clean the memory
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        (0, runner_1.setFn)(task, null);
    };
    task.onFailed = [cleanup];
    task.onFinished = [cleanup];
});
function createBenchmarkFunction(fn) {
    return (0, utils_1.createChainable)(["skip", "only"], fn);
}
function coerceToOptsObj(idOrOpts, fn) {
    let opts;
    if (typeof idOrOpts === "string") {
        if (!fn)
            throw Error("fn arg must be set");
        opts = { id: idOrOpts, fn };
    }
    else {
        if (fn) {
            opts = { ...idOrOpts, fn };
        }
        else {
            const optsWithFn = idOrOpts;
            if (!optsWithFn.fn)
                throw Error("opts.fn arg must be set");
            opts = optsWithFn;
        }
    }
    return opts;
}
/**
 * Customize benchmark opts for a describe block
 * ```ts
 * describe("suite A1", function () {
 *   setBenchOpts({runs: 100});
 *   // 100 runs
 *   itBench("bench A1.1", function() {});
 *   itBench("bench A1.2", function() {});
 *   // 300 runs
 *   itBench({id: "bench A1.3", runs: 300}, function() {});
 *
 *   // Supports nesting, child has priority over parent.
 *   // Arrow functions can be used, won't break it.
 *   describe("suite A2", () => {
 *     setBenchOpts({runs: 200});
 *     // 200 runs.
 *     itBench("bench A2.1", () => {});
 *   })
 * })
 * ```
 */
function setBenchOpts(opts) {
    const suite = (0, runner_1.getCurrentSuite)();
    globalState_js_1.store.setOptions(suite, opts);
    suite.on("afterAll", () => {
        globalState_js_1.store.removeOptions(suite);
    });
}
exports.setBenchmarkOptions = setBenchOpts;
//# sourceMappingURL=benchmarkFn.js.map