import { getContext } from "./context.js";
export var GithubCommentTag;
(function (GithubCommentTag) {
    GithubCommentTag["PerformanceReport"] = "benchmarkbot/action";
    GithubCommentTag["ComparisonReport"] = "benchmarkbot/compare";
})(GithubCommentTag || (GithubCommentTag = {}));
export async function commentToPrUpdatable(prNumber, body, tag) {
    const { repo, octokit } = getContext();
    // Append tag so the comment is findable latter
    const bodyWithTag = `${body}\n\n\n> by ${tag}`;
    const comments = await octokit.rest.issues.listComments({
        ...repo,
        issue_number: prNumber,
    });
    const prevComment = comments.data.find((c) => c.body && c.body.includes(tag));
    if (prevComment) {
        // Update
        await octokit.rest.issues.updateComment({
            ...repo,
            issue_number: prNumber,
            comment_id: prevComment.id,
            body: bodyWithTag,
        });
    }
    else {
        // Create
        await octokit.rest.issues.createComment({
            ...repo,
            issue_number: prNumber,
            body: bodyWithTag,
        });
    }
}
export async function commentToCommit(commitSha, body) {
    const { repo, octokit } = getContext();
    await octokit.rest.repos.createCommitComment({
        ...repo,
        commit_sha: commitSha,
        body,
    });
}
export async function getGithubDefaultBranch() {
    const { repo, octokit } = getContext();
    const thisRepo = await octokit.rest.repos.get({
        ...repo,
    });
    return thisRepo.data.default_branch;
}
//# sourceMappingURL=octokit.js.map