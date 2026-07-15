import { File, Suite, Task, VitestRunner, VitestRunnerConfig, VitestRunnerImportSource } from "@vitest/runner";
import { Benchmark, BenchmarkOpts, BenchmarkResults } from "../types.js";
import { BenchmarkReporter } from "./reporter.js";
export declare class BenchmarkRunner implements VitestRunner {
    readonly triggerGC: boolean;
    readonly config: VitestRunnerConfig;
    readonly reporter: BenchmarkReporter;
    readonly prevBench: Benchmark | null;
    readonly benchmarkOpts: BenchmarkOpts;
    constructor({ prevBench, benchmarkOpts }: {
        prevBench: Benchmark | null;
        benchmarkOpts: BenchmarkOpts;
    });
    onBeforeRunSuite(suite: Suite): void;
    onAfterRunSuite(suite: Suite): void;
    onBeforeRunTask(task: Task): void;
    onTaskFinished(task: Task): Promise<void>;
    onAfterRunTask(task: Task): Promise<void>;
    onAfterRunFiles(files: File[]): void;
    importFile(filepath: string, source: VitestRunnerImportSource): Promise<void>;
    process(files: string[]): Promise<BenchmarkResults>;
}
//# sourceMappingURL=runner.d.ts.map