"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AverageCalculation = exports.Convergence = void 0;
/** Algorithms to detect when to stop the benchmark runs */
var Convergence;
(function (Convergence) {
    /**
     * **Linear**:
     *
     * Uses a moving-average approach to check for convergence by comparing
     * how consecutive averages change over time. Concretely, the logic tracks
     * a few past average values (e.g. last 3 averages) and determines if:
     *
     * 1. The difference between the most recent average and the oldest
     *    average is sufficiently small (linear convergence).
     * 2. Additionally, it may check that the “midpoint” or intermediate average
     *    is consistent with the trend (quadratic element in the code).
     *
     * This approach works best in relatively stable environments or for
     * functions whose execution times fluctuate minimally. However, if there is
     * high noise or if runs are extremely fast (on the nanosecond scale),
     * you might see premature stopping or extended run times.
     */
    Convergence["Linear"] = "linear";
    /**
     * **Coefficient of Variation (CV)**:
     *
     * This approach calculates the ratio of the sample standard deviation
     * to the mean (σ/μ) over all data points collected so far.
     * - If the CV falls below a specified threshold (convergeFactor),
     *   we consider that “stable” and stop.
     * - As a fallback, if too many runs occur without convergence,
     *   the code may compare mean vs. median to decide if it’s time to stop.
     *
     * Strengths:
     * - Good for benchmarks with moderate noise: it normalizes variation by
     *   the mean, so it handles scale differences well.
     * - Straightforward to implement and interpret (CV < x%).
     *
     * Limitations:
     * - Highly noisy benchmarks or micro benchmarks (few nanoseconds) can
     *   cause erratic CV values. If the noise is large relative to the mean,
     *   convergence may never be triggered. Conversely, extremely uniform runs
     *   can cause an instant (potentially premature) stop.
     */
    Convergence["CV"] = "cv";
})(Convergence || (exports.Convergence = Convergence = {}));
/** How to calculate average for output */
var AverageCalculation;
(function (AverageCalculation) {
    /** Calculate simple average */
    AverageCalculation["Simple"] = "simple";
    /** Clean the outliers first then calculate the average */
    AverageCalculation["CleanOutliers"] = "clean-outliers";
})(AverageCalculation || (exports.AverageCalculation = AverageCalculation = {}));
//# sourceMappingURL=types.js.map