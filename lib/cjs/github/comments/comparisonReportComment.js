"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.benchmarkComparisonComment = benchmarkComparisonComment;
const render_js_1 = require("../../utils/render.js");
function benchmarkComparisonComment(report) {
    return `
## Benchmark Comparison Report

${(0, render_js_1.renderBenchmarkComparisonTable)(report, "html")}
`;
}
//# sourceMappingURL=comparisonReportComment.js.map