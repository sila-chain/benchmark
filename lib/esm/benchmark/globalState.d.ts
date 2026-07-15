import type { Suite, SuiteCollector, Task } from "@vitest/runner";
import { BenchmarkResult, BenchmarkOpts, BenchmarkResults } from "../types.js";
export declare const store: {
    getResult(id: string): BenchmarkResult | undefined;
    setResult(id: string, result: BenchmarkResult): void;
    getAllResults(): BenchmarkResults;
    getOptions(suite: Task | Suite | SuiteCollector): BenchmarkOpts | undefined;
    setOptions(suite: Task | Suite | SuiteCollector, opts: BenchmarkOpts): void;
    removeOptions(suite: Task | Suite | SuiteCollector): void;
    setGlobalOptions(opts: Partial<BenchmarkOpts>): void;
    getGlobalOptions(): BenchmarkOpts | undefined;
};
//# sourceMappingURL=globalState.d.ts.map