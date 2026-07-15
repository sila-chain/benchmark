"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compare = compare;
const node_path_1 = __importDefault(require("node:path"));
const node_fs_1 = __importDefault(require("node:fs"));
const local_js_1 = require("../history/local.js");
const output_js_1 = require("../utils/output.js");
const compute_js_1 = require("../compare/compute.js");
const render_js_1 = require("../utils/render.js");
const context_js_1 = require("../github/context.js");
const index_js_1 = require("../github/comments/index.js");
const comparisonReportComment_js_1 = require("../github/comments/comparisonReportComment.js");
const octokit_js_1 = require("../github/octokit.js");
async function compare({ dirs }) {
    (0, output_js_1.consoleLog)("Comparing benchmarks:");
    for (const dir of dirs) {
        (0, output_js_1.consoleLog)(`- ${dir}`);
    }
    const benchmarks = [];
    for (const dir of dirs) {
        const dirPath = node_path_1.default.resolve(dir);
        if (!node_fs_1.default.existsSync(dirPath)) {
            throw Error(`Benchmark directory ${dirPath} does not exits`);
        }
        const provider = new local_js_1.LocalHistoryProvider(dirPath);
        try {
            const history = await provider.readHistory();
            if (history.length === 0) {
                throw Error(`Benchmark directory ${dirPath} does not contain history.`);
            }
            benchmarks.push(history[0]);
        }
        catch {
            throw Error(`Benchmark directory ${dirPath} does not contain history, nor a valid benchmark.`);
        }
    }
    const resultsComp = (0, compute_js_1.computeComparisonReport)(benchmarks);
    (0, output_js_1.consoleLog)((0, render_js_1.renderBenchmarkComparisonTable)(resultsComp, "cli"));
    if ((0, context_js_1.isGaRun)()) {
        await (0, index_js_1.postGaComment)({
            commentBody: (0, comparisonReportComment_js_1.benchmarkComparisonComment)(resultsComp),
            tag: octokit_js_1.GithubCommentTag.ComparisonReport,
            commentOnPush: true,
        });
    }
}
//# sourceMappingURL=compare.js.map