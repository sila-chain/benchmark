import { startTests, } from "@vitest/runner";
import path from "node:path";
import Debug from "debug";
import { BenchmarkReporter } from "./reporter.js";
import { store } from "./globalState.js";
const debug = Debug("@sila-chain/benchmark/runner");
export class BenchmarkRunner {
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
            setupFiles: benchmarkOpts.setupFiles ? benchmarkOpts.setupFiles.map((s) => path.resolve(s)) : [],
            retry: 0,
        };
        this.triggerGC = benchmarkOpts.triggerGC ?? false;
        this.prevBench = prevBench;
        this.benchmarkOpts = benchmarkOpts;
        this.reporter = new BenchmarkReporter({ prevBench, benchmarkOpts });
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
        await import(url);
    }
    async process(files) {
        store.setGlobalOptions(this.benchmarkOpts);
        debug("starting tests %O", files);
        const res = await startTests(files, this);
        const passed = res.filter((r) => r.result?.state == "pass");
        const skipped = res.filter((r) => r.result?.state == "skip");
        const failed = res.filter((r) => r.result?.state == "fail");
        debug("finished tests. passed: %i, skipped: %i, failed: %i", passed.length, skipped.length, failed.length);
        if (passed.length + skipped.length + failed.length === res.length) {
            return store.getAllResults();
        }
        throw new Error("Some tests cause returned with unknown state");
    }
}
//# sourceMappingURL=runner.js.map