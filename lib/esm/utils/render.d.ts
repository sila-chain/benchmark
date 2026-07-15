import { BenchmarkComparisonReport, PerformanceReport, PerformanceResult } from "../types.js";
type CommitsSha = Pick<PerformanceReport, "currCommitSha" | "prevCommitSha">;
export declare function renderPerformanceTable(results: PerformanceResult[], { currCommitSha, prevCommitSha }: CommitsSha, output: "cli" | "html"): string;
export declare function renderBenchmarkComparisonTable(benchComp: BenchmarkComparisonReport, output: "cli" | "html"): string;
export {};
//# sourceMappingURL=render.d.ts.map