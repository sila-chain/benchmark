"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BenchmarkReporter = void 0;
const output_js_1 = require("../utils/output.js");
const globalState_js_1 = require("./globalState.js");
const format_js_1 = require("./format.js");
const options_js_1 = require("./options.js");
class BenchmarkReporter {
    indents = 0;
    failed = 0;
    passed = 0;
    skipped = 0;
    prevResults;
    threshold;
    constructor({ prevBench, benchmarkOpts }) {
        this.prevResults = new Map();
        this.threshold = benchmarkOpts.threshold ?? options_js_1.defaultBenchmarkOptions.threshold;
        if (prevBench) {
            for (const bench of prevBench.results) {
                this.prevResults.set(bench.id, bench);
            }
        }
    }
    onTestStarted(task) {
        if (task.mode === "skip") {
            this.skipped++;
            (0, output_js_1.consoleLog)(`${this.indent()}${(0, output_js_1.color)("pending", "  - %s")}`, task.name);
        }
        else if (task.mode === "todo") {
            this.skipped++;
            (0, output_js_1.consoleLog)(`${this.indent()}${(0, output_js_1.color)("pending", "  - %s")}`, task.name);
        }
    }
    onTestFinished(task) {
        const { result } = task;
        if (!result) {
            (0, output_js_1.consoleLog)(`${this.indent()}${(0, output_js_1.color)("pending", " - %s")}`, `${task.name} - can not find result`);
            return;
        }
        switch (result.state) {
            case "skip": {
                this.skipped++;
                (0, output_js_1.consoleLog)(`${this.indent()}${(0, output_js_1.color)("pending", "  - %s")}`, task.name);
                break;
            }
            case "fail": {
                this.failed++;
                const fmt = this.indent() + (0, output_js_1.color)("fail", "  " + output_js_1.symbols.err) + (0, output_js_1.color)("fail", " %s");
                (0, output_js_1.consoleLog)(fmt, task.name);
                (0, output_js_1.consoleLog)(task.result?.errors?.map((e) => e.stackStr).join("\n"));
                break;
            }
            case "pass": {
                try {
                    const result = globalState_js_1.store.getResult(task.name);
                    if (!result) {
                        // Render regular test
                        const fmt = this.indent() + (0, output_js_1.color)("checkmark", "  " + output_js_1.symbols.ok) + (0, output_js_1.color)("pass", " %s");
                        (0, output_js_1.consoleLog)(fmt, task.name);
                        this.passed++;
                        return;
                    }
                    // Render benchmark
                    const threshold = result.threshold ?? this.threshold;
                    const prevResult = this.prevResults.get(result.id) ?? null;
                    const resultRow = (0, format_js_1.formatResultRow)(result, prevResult, threshold);
                    if (!prevResult) {
                        const fmt = this.indent() + (0, output_js_1.color)("checkmark", "  " + output_js_1.symbols.ok) + " " + resultRow;
                        (0, output_js_1.consoleLog)(fmt);
                        this.passed++;
                        return;
                    }
                    const ratio = result.averageNs / prevResult.averageNs;
                    if (ratio > threshold) {
                        const fmt = this.indent() + (0, output_js_1.color)("fail", "  " + output_js_1.symbols.bang) + " " + resultRow;
                        (0, output_js_1.consoleLog)(fmt);
                        this.failed++;
                        return;
                    }
                    const fmt = this.indent() + (0, output_js_1.color)("checkmark", "  " + output_js_1.symbols.ok) + " " + resultRow;
                    (0, output_js_1.consoleLog)(fmt);
                    this.passed++;
                }
                catch (e) {
                    this.failed++;
                    (0, output_js_1.consoleLog)(e);
                    process.exitCode = 1;
                    throw e;
                }
            }
        }
    }
    onSuiteStarted(suite) {
        this.indents++;
        (0, output_js_1.consoleLog)((0, output_js_1.color)("suite", "%s%s"), this.indent(), suite.name);
        if (suite.result?.state === "fail") {
            (0, output_js_1.consoleLog)("Error loading suit.", suite.result?.errors);
            --this.indents;
            (0, output_js_1.consoleLog)();
            return;
        }
        // If the suit contains only skipped tests then runner does not start the test tasks at all
        if (suite.tasks.filter((t) => t.mode !== "skip" && t.mode !== "todo").length === 0) {
            for (const task of suite.tasks) {
                if (task.type === "suite") {
                    this.onSuiteStarted(task);
                }
                else {
                    this.skipped++;
                    (0, output_js_1.consoleLog)(`${this.indent()}${(0, output_js_1.color)("pending", "  - %s")}`, task.name);
                }
            }
            --this.indents;
            (0, output_js_1.consoleLog)();
        }
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onSuiteFinished(_suite) {
        --this.indents;
        if (this.indents === 1) {
            (0, output_js_1.consoleLog)();
        }
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onComplete(_files) {
        (0, output_js_1.consoleLog)();
        this.indents += 2;
        (0, output_js_1.consoleLog)((0, output_js_1.color)("checkmark", "%s%s"), this.indent(), `${this.passed} passing`);
        (0, output_js_1.consoleLog)((0, output_js_1.color)("fail", "%s%s"), this.indent(), `${this.failed} failed`);
        (0, output_js_1.consoleLog)((0, output_js_1.color)("pending", "%s%s"), this.indent(), `${this.skipped} pending`);
        (0, output_js_1.consoleLog)();
    }
    indent() {
        return Array(this.indents).join("  ");
    }
}
exports.BenchmarkReporter = BenchmarkReporter;
//# sourceMappingURL=reporter.js.map