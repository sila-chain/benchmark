export declare const MAX_FRACTION = 8;
export declare function roundDecimal(n: number): number;
/**
 * Computes the total of all values in the array by sequentially adding each element.
 * Handles both positive and negative BigInt values without precision loss.
 */
export declare function calcSum<T extends number | bigint>(arr: T[]): bigint;
/**
 * Determines the central tendency by dividing the total sum by the number of elements.
 * Uses integer division that naturally truncates decimal remainders.
 */
export declare function calcMean<T extends number | bigint>(arr: T[]): number;
/**
 * Quantifies data spread by averaging squared deviations from the mean.
 * A value of zero indicates identical values, larger values show greater dispersion.
 */
export declare function calcVariance<T extends number | bigint>(arr: T[], mean: number): number;
/**
 * Quantifies data spread by averaging squared deviations from the mean.
 * A value of zero indicates identical values, larger values show greater dispersion.
 */
export declare function calcUnbiasedVariance<T extends number | bigint>(arr: T[], mean: number): number;
/**
 * Organizes values from smallest to largest while preserving the original array.
 * Essential for percentile-based calculations like median and quartiles.
 */
export declare function sortData<T extends bigint | number>(arr: T[]): T[];
/**
 * Identifies the middle value that separates higher and lower halves of the dataset.
 * For even-sized arrays, averages the two central values to find the midpoint.
 */
export declare function calcMedian<T extends bigint | number>(arr: T[], sorted: boolean): number;
/**
 * Determines cutoff points that divide data into four equal-frequency segments.
 * Uses linear interpolation to estimate values between actual data points.
 */
export declare function calcQuartile<T extends number | bigint>(arr: T[], sorted: boolean, percentile: number): number;
/**
 * Configures how aggressively outlier detection removes edge values.
 * - Mild: Removes typical anomalies (e.g., temporary CPU spikes)
 * - Strict: Only filters extreme deviations (e.g., measurement errors)
 */
export declare enum OutlierSensitivity {
    /**
     * A standard multiplier for detecting mild outliers. Captures ~99.3% of normally distributed data.
     */
    Mild = 1.5,
    /**
     * A stricter multiplier for detecting extreme outliers. Captures ~99.99% of normally distributed data.
     */
    Strict = 3
}
/**
 * Isolates the core dataset by excluding values far from the central cluster.
 * Uses quartile ranges to establish inclusion boundaries, preserving data integrity
 * while eliminating measurement noise. Sorting can be bypassed for pre-processed data.
 *
 * We use the `IQR` Interquartile Range method to detect the outliers. IQR is distribution
 * of difference of Q3 - Q1 and represents the middle 50% of the data.:
 * - Q1 (First Quartile): The 25th percentile (25% of the data is below this value).
 * - Q3 (Third Quartile): The 75th percentile (75% of the data is below this value).
 *
 * The `OutlierSensitivity` is scaling factors applied to the IQR to determine how far data points
 * can deviate from the quartiles before being considered outliers.
 */
export declare function filterOutliers<T extends number | bigint>(arr: T[], sorted: boolean, sensitivity: OutlierSensitivity): T[];
//# sourceMappingURL=math.d.ts.map