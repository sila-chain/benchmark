"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runBenchFn = runBenchFn;
const debug_1 = __importDefault(require("debug"));
const types_js_1 = require("../types.js");
const math_js_1 = require("../utils/math.js");
const options_js_1 = require("./options.js");
const linearAverage_js_1 = require("./convergence/linearAverage.js");
const coefficientOfVariance_js_1 = require("./convergence/coefficientOfVariance.js");
const debug = (0, debug_1.default)("@sila-chain/benchmark/run");
const convergenceCriteria = {
    [types_js_1.Convergence.Linear]: linearAverage_js_1.createLinearConvergenceCriteria,
    [types_js_1.Convergence.CV]: coefficientOfVariance_js_1.createCVConvergenceCriteria,
};
async function runBenchFn(opts) {
    const { id, before, beforeEach, fn, ...rest } = opts;
    debug("running %o", id);
    const benchOptions = (0, options_js_1.getBenchmarkOptionsWithDefaults)(rest);
    const { maxMs, maxRuns, maxWarmUpMs, maxWarmUpRuns, runsFactor, threshold, convergence, averageCalculation } = benchOptions;
    if (maxWarmUpMs >= maxMs) {
        throw new Error(`Warmup time must be lower than max run time. maxWarmUpMs: ${maxWarmUpMs}, maxMs: ${maxMs}`);
    }
    if (maxWarmUpRuns >= maxRuns) {
        throw new Error(`Warmup runs must be lower than max runs. maxWarmUpRuns: ${maxWarmUpRuns}, maxRuns: ${maxRuns}`);
    }
    if (averageCalculation !== "simple" && averageCalculation !== "clean-outliers") {
        throw new Error(`Average calculation logic is not defined. ${averageCalculation}`);
    }
    if (!Object.values(types_js_1.Convergence).includes(convergence)) {
        throw new Error(`Unknown convergence value ${convergence}. Valid values are ${Object.values(types_js_1.Convergence)}`);
    }
    // Ratio of maxMs that the warmup is allow to take from elapsedMs
    const maxWarmUpRatio = 0.5;
    const maxWarmUpNs = BigInt(benchOptions.maxWarmUpMs) * BigInt(1e6);
    const runsNs = [];
    const startRunMs = Date.now();
    const shouldTerminate = convergenceCriteria[convergence](startRunMs, benchOptions);
    let runIdx = 0;
    let totalNs = BigInt(0);
    let totalWarmUpNs = BigInt(0);
    let totalWarmUpRuns = 0;
    let isWarmUpPhase = maxWarmUpNs > 0 && maxWarmUpRuns > 0;
    debug("starting before");
    const inputAll = before ? await before() : undefined;
    debug("finished before");
    while (true) {
        debug("executing individual run isWarmUpPhase=%o", isWarmUpPhase);
        const elapsedMs = Date.now() - startRunMs;
        debug("starting beforeEach");
        const input = beforeEach ? await beforeEach(inputAll, runIdx) : undefined;
        debug("finished beforeEach");
        const startNs = process.hrtime.bigint();
        await fn(input);
        const endNs = process.hrtime.bigint();
        const runNs = endNs - startNs;
        // Useful when the event loop needs to tick to free resources created by fn()
        if (opts.yieldEventLoopAfterEach) {
            await new Promise((r) => setTimeout(r, 0));
        }
        if (isWarmUpPhase) {
            // Warm-up, do not count towards results
            totalWarmUpRuns += 1;
            totalWarmUpNs += runNs;
            // On any warm-up finish condition, mark isWarmUp = true to prevent having to check them again
            if (totalWarmUpNs >= maxWarmUpNs || totalWarmUpRuns >= maxWarmUpRuns || elapsedMs / maxMs >= maxWarmUpRatio) {
                isWarmUpPhase = false;
            }
            continue;
        }
        // Persist results
        runIdx += 1;
        totalNs += runNs;
        runsNs.push(runNs);
        if (shouldTerminate(runIdx, totalNs, runsNs)) {
            break;
        }
    }
    if (runIdx === 0) {
        // Try to guess what happened
        if (totalWarmUpRuns > 0) {
            throw Error(`
No run was completed before 'maxMs' ${maxMs}, but did ${totalWarmUpRuns} warm-up runs.
Consider adjusting 'maxWarmUpMs' or 'maxWarmUpRuns' options orextend 'maxMs'
if your function is very slow.
`.trim());
        }
        else {
            throw Error(`
No run was completed before 'maxMs' ${maxMs}. Consider extending the 'maxMs' time if
either the before(), beforeEach() or fn() functions are too slow.
`.trim());
        }
    }
    let averageNs;
    if (averageCalculation === "simple") {
        averageNs = Number(totalNs / BigInt(runIdx)) / runsFactor;
    }
    if (averageCalculation === "clean-outliers") {
        const cleanData = (0, math_js_1.filterOutliers)(runsNs, false, math_js_1.OutlierSensitivity.Mild);
        averageNs = Number((0, math_js_1.calcSum)(cleanData) / BigInt(cleanData.length)) / runsFactor;
    }
    return {
        result: {
            id: id,
            averageNs,
            runsDone: runIdx,
            totalMs: Date.now() - startRunMs,
            threshold,
        },
        runsNs,
    };
}
//# sourceMappingURL=runBenchmarkFn.js.map