"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultBenchmarkOptions = void 0;
exports.getBenchmarkOptionsWithDefaults = getBenchmarkOptionsWithDefaults;
const types_js_1 = require("../types.js");
exports.defaultBenchmarkOptions = {
    minRuns: 1,
    maxRuns: Infinity,
    minMs: 100,
    maxMs: Infinity,
    maxWarmUpRuns: 1000,
    maxWarmUpMs: 500,
    convergeFactor: 0.5 / 100, // 0.5%
    runsFactor: 1,
    yieldEventLoopAfterEach: false,
    timeoutBench: 10_000,
    noThreshold: false,
    triggerGC: false,
    setupFiles: [],
    skip: false,
    only: false,
    threshold: 2,
    convergence: types_js_1.Convergence.Linear,
    averageCalculation: types_js_1.AverageCalculation.Simple,
};
function getBenchmarkOptionsWithDefaults(opts) {
    const options = Object.assign({}, exports.defaultBenchmarkOptions, opts);
    if (options.noThreshold) {
        options.threshold = Infinity;
    }
    if (options.maxMs && options.maxMs > options.timeoutBench) {
        options.timeoutBench = options.maxMs * 1.5;
    }
    if (options.minMs && options.minMs > options.timeoutBench) {
        options.timeoutBench = options.minMs * 1.5;
    }
    return options;
}
//# sourceMappingURL=options.js.map