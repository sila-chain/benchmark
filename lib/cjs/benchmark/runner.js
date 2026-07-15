"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BenchmarkRunner = void 0;
const runner_1 = require("@vitest/runner");
const node_path_1 = __importDefault(require("node:path"));
const debug_1 = __importDefault(require("debug"));
const reporter_js_1 = require("./reporter.js");
const globalState_js_1 = require("./globalState.js");
const debug = (0, debug_1.default)("@sila-chain/benchmark/runner");
class BenchmarkRunner {
    triggerGC;
    config;
    reporter;
    prevBench;
    benchmarkOpts;
    constructor({ prevBench, benchmarkOpts }) {
        this.config = {
            root: "",
            sequence: { seed: 1234, hooks: "list", setupFiles: "list" },
            passWithNoTests: false,
            maxConcurrency: 1,
            hookTimeout: 10_0000,
            testTimeout: 10_0000,
            setupFiles: benchmarkOpts.setupFiles ? benchmarkOpts.setupFiles.map((s) => node_path_1.default.resolve(s)) : [],
            retry: 0,
        };
        this.triggerGC = benchmarkOpts.triggerGC ?? false;
        this.prevBench = prevBench;
        this.benchmarkOpts = benchmarkOpts;
        this.reporter = new reporter_js_1.BenchmarkReporter({ prevBench, benchmarkOpts });
    }
    onBeforeRunSuite(suite) {
        this.reporter.onSuiteStarted(suite);
    }
    onAfterRunSuite(suite) {
        this.reporter.onSuiteFinished(suite);
    }
    onBeforeRunTask(task) {
        this.reporter.onTestStarted(task);
    }
    async onTaskFinished(task) {
        this.reporter.onTestFinished(task);
        // To help maintain consistent memory usage patterns
        // we trigger garbage collection manually
        if (this.triggerGC && global.gc) {
            global.gc();
            // Make sure the syn operation is off the event loop
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    async onAfterRunTask(task) {
        // To help maintain consistent memory usage patterns
        // we trigger garbage collection manually
        if (this.triggerGC && global.gc) {
            global.gc();
            // Make sure the syn operation is off the event loop
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
    }
    onAfterRunFiles(files) {
        this.reporter.onComplete(files);
    }
    async importFile(filepath, source) {
        let url = filepath;
        if (source === "setup") {
            url = `${url}?key=${Date.now()}`;
        }
        // TODO: Implement file caching mechanism later
        await Promise.resolve(`${url}`).then(s => __importStar(require(s)));
    }
    async process(files) {
        globalState_js_1.store.setGlobalOptions(this.benchmarkOpts);
        debug("starting tests %O", files);
        const res = await (0, runner_1.startTests)(files, this);
        const passed = res.filter((r) => r.result?.state == "pass");
        const skipped = res.filter((r) => r.result?.state == "skip");
        const failed = res.filter((r) => r.result?.state == "fail");
        debug("finished tests. passed: %i, skipped: %i, failed: %i", passed.length, skipped.length, failed.length);
        if (passed.length + skipped.length + failed.length === res.length) {
            return globalState_js_1.store.getAllResults();
        }
        throw new Error("Some tests cause returned with unknown state");
    }
}
exports.BenchmarkRunner = BenchmarkRunner;
//# sourceMappingURL=runner.js.map