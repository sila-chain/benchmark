"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GithubCommentTag = void 0;
exports.commentToPrUpdatable = commentToPrUpdatable;
exports.commentToCommit = commentToCommit;
exports.getGithubDefaultBranch = getGithubDefaultBranch;
const context_js_1 = require("./context.js");
var GithubCommentTag;
(function (GithubCommentTag) {
    GithubCommentTag["PerformanceReport"] = "benchmarkbot/action";
    GithubCommentTag["ComparisonReport"] = "benchmarkbot/compare";
})(GithubCommentTag || (exports.GithubCommentTag = GithubCommentTag = {}));
async function commentToPrUpdatable(prNumber, body, tag) {
    const { repo, octokit } = (0, context_js_1.getContext)();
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
async function commentToCommit(commitSha, body) {
    const { repo, octokit } = (0, context_js_1.getContext)();
    await octokit.rest.repos.createCommitComment({
        ...repo,
        commit_sha: commitSha,
        body,
    });
}
async function getGithubDefaultBranch() {
    const { repo, octokit } = (0, context_js_1.getContext)();
    const thisRepo = await octokit.rest.repos.get({
        ...repo,
    });
    return thisRepo.data.default_branch;
}
//# sourceMappingURL=octokit.js.map