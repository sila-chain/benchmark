"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = run;
const github = __importStar(require("@actions/github"));
const debug_1 = __importDefault(require("debug"));
const index_js_1 = require("../history/index.js");
const shouldPersist_js_1 = require("../history/shouldPersist.js");
const schema_js_1 = require("../history/schema.js");
const index_js_2 = require("../compare/index.js");
const index_js_3 = require("../utils/index.js");
const compute_js_1 = require("../compare/compute.js");
const index_js_4 = require("../github/comments/index.js");
const context_js_1 = require("../github/context.js");
const runner_js_1 = require("../benchmark/runner.js");
const options_js_1 = require("./options.js");
const output_js_1 = require("../utils/output.js");
const provider_js_1 = require("../history/provider.js");
const performanceReportComment_js_1 = require("../github/comments/performanceReportComment.js");
const octokit_js_1 = require("../github/octokit.js");
const options_js_2 = require("../benchmark/options.js");
const debug = (0, debug_1.default)("@sila-chain/benchmark/cli");
async function run(opts_) {
    const opts = Object.assign({}, options_js_1.optionsDefault, opts_);
    // Retrieve history
    const historyProvider = (0, index_js_1.getHistoryProvider)(opts);
    (0, output_js_1.consoleLog)(`Connected to historyProvider: ${historyProvider.providerInfo()}`);
    // Select prev benchmark to compare against
    const compareWith = await (0, index_js_2.resolveCompareWith)(opts);
    const prevBench = await (0, index_js_2.resolvePrevBenchmark)(compareWith, historyProvider);
    if (prevBench) {
        (0, output_js_1.consoleLog)(`Found previous benchmark for ${(0, index_js_2.renderCompareWith)(compareWith)}, at commit ${prevBench.commitSha}`);
        (0, schema_js_1.validateBenchmark)(prevBench);
    }
    else {
        (0, output_js_1.consoleLog)(`No previous benchmark found for ${(0, index_js_2.renderCompareWith)(compareWith)}`);
    }
    const { files, unmatchedFiles } = await (0, index_js_3.collectFiles)(opts).catch((err) => {
        (0, output_js_1.consoleLog)("Error loading up spec patterns");
        throw err;
    });
    if (unmatchedFiles.length > 0) {
        (0, output_js_1.consoleLog)(`Found unmatched files: \n${unmatchedFiles.join("\n")}\n`);
    }
    if (files.length === 0) {
        (0, output_js_1.consoleLog)(`Can not find any matching spec file for ${opts.spec.join(",")}\n`);
        process.exit(1);
    }
    try {
        const runner = new runner_js_1.BenchmarkRunner({ prevBench, benchmarkOpts: opts });
        const results = await runner.process(opts.sort ? (0, index_js_3.sortFiles)(files) : files);
        if (results.length === 0) {
            throw Error("No benchmark result was produced");
        }
        const currentCommit = await (0, index_js_3.getCurrentCommitInfo)();
        const currBench = {
            commitSha: currentCommit.commitSha,
            results,
        };
        // Persist new benchmark data
        const currentBranch = await (0, index_js_3.getCurrentBranch)();
        const shouldPersist = await (0, shouldPersist_js_1.resolveShouldPersist)(opts, currentBranch);
        debug("detecting to persist results. found: %o", shouldPersist);
        if (shouldPersist === true) {
            const branch = currentCommit.branch ??
                (0, index_js_3.parseBranchFromRef)(github.context.ref ?? (await (0, index_js_3.shell)("git symbolic-ref HEAD")), historyProvider.type === provider_js_1.HistoryProviderType.Local);
            (0, output_js_1.consoleLog)(`Persisting new benchmark data for branch '${branch}' commit '${currBench.commitSha}'`);
            // TODO: prune and limit total entries
            // appendBenchmarkToHistoryAndPrune(history, currBench, branch, opts);
            await historyProvider.writeLatestInBranch(branch, currBench);
            await historyProvider.writeToHistory(currBench);
        }
        const resultsComp = (0, compute_js_1.computePerformanceReport)(currBench, prevBench, opts.threshold ?? options_js_2.defaultBenchmarkOptions.threshold);
        debug("detecting to post comment. skipPostComment: %o, isGaRun: %o", !opts.skipPostComment, (0, context_js_1.isGaRun)());
        if (!opts.skipPostComment && (0, context_js_1.isGaRun)()) {
            await (0, index_js_4.postGaComment)({
                commentBody: (0, performanceReportComment_js_1.performanceReportComment)(resultsComp),
                tag: octokit_js_1.GithubCommentTag.PerformanceReport,
                commentOnPush: resultsComp.someFailed,
            });
        }
        if (resultsComp.someFailed && !opts.noThrow) {
            throw Error("Performance regression");
        }
    }
    catch (err) {
        (0, output_js_1.consoleLog)(`Error processing benchmark files. ${err.message}`);
        throw err;
    }
}
//# sourceMappingURL=run.js.map