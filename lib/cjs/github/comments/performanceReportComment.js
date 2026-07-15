"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.performanceReportComment = performanceReportComment;
const render_js_1 = require("../../utils/render.js");
function performanceReportComment(report) {
    const isFailedResults = report.results.filter((r) => r.isFailed);
    const isImprovedResults = report.results.filter((r) => r.isImproved);
    if (report.someFailed) {
        return `
## :warning: **Performance Alert** :warning:

Possible performance regression was detected for some benchmarks.
Benchmark result of this commit is worse than the previous benchmark result exceeding threshold.

${(0, render_js_1.renderPerformanceTable)(isFailedResults, report, "html")}

<details><summary>Full benchmark results</summary>
${(0, render_js_1.renderPerformanceTable)(report.results, report, "html")}
</details>
`;
    }
    if (isImprovedResults.length > 0) {
        return `
## Performance Report

🚀🚀 Significant benchmark improvement detected

${(0, render_js_1.renderPerformanceTable)(isImprovedResults, report, "html")}

<details><summary>Full benchmark results</summary>
${(0, render_js_1.renderPerformanceTable)(report.results, report, "html")}
</details>
`;
    }
    return `
## Performance Report

✔️ no performance regression detected

<details><summary>Full benchmark results</summary>
${(0, render_js_1.renderPerformanceTable)(report.results, report, "html")}
</details>
`;
}
//# sourceMappingURL=performanceReportComment.js.map