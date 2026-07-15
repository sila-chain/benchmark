import { Task, Suite, File } from "@vitest/runner";
import { Benchmark, BenchmarkOpts, BenchmarkResult } from "../types.js";
export declare class BenchmarkReporter {
    indents: number;
    failed: number;
    passed: number;
    skipped: number;
    readonly prevResults: Map<string, BenchmarkResult>;
    readonly threshold: number;
    constructor({ prevBench, benchmarkOpts }: {
        prevBench: Benchmark | null;
        benchmarkOpts: BenchmarkOpts;
    });
    onTestStarted(task: Task): void;
    onTestFinished(task: Task): void;
    onSuiteStarted(suite: Suite): void;
    onSuiteFinished(_suite: Suite): void;
    onComplete(_files: File[]): void;
    protected indent(): string;
}
//# sourceMappingURL=reporter.d.ts.map