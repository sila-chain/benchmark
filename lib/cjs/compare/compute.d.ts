import { PerformanceReport, Benchmark, BenchmarkComparisonReport } from "../types.js";
export declare function computeComparisonReport(benchmarks: Benchmark[]): BenchmarkComparisonReport;
export declare function computePerformanceReport(currBench: Benchmark, prevBench: Benchmark | null, threshold: number): PerformanceReport;
//# sourceMappingURL=compute.d.ts.map