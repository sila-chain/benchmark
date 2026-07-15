export declare enum GithubCommentTag {
    PerformanceReport = "benchmarkbot/action",
    ComparisonReport = "benchmarkbot/compare"
}
export declare function commentToPrUpdatable(prNumber: number, body: string, tag: GithubCommentTag): Promise<void>;
export declare function commentToCommit(commitSha: string, body: string): Promise<void>;
export declare function getGithubDefaultBranch(): Promise<string>;
//# sourceMappingURL=octokit.d.ts.map