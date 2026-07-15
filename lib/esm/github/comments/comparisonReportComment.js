import { renderBenchmarkComparisonTable } from "../../utils/render.js";
export function benchmarkComparisonComment(report) {
    return `
## Benchmark Comparison Report

${renderBenchmarkComparisonTable(report, "html")}
`;
}
//# sourceMappingURL=comparisonReportComment.js.map