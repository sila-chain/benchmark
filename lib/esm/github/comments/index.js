import * as github from "@actions/github";
import { getGithubEventData } from "../../utils/index.js";
import { commentToCommit, commentToPrUpdatable } from "../octokit.js";
export async function postGaComment({ commentBody, tag, commentOnPush, }) {
    switch (github.context.eventName) {
        case "pull_request": {
            const eventData = getGithubEventData();
            const prNumber = eventData.number;
            if (!prNumber) {
                throw Error("github event data has no PR number");
            }
            await commentToPrUpdatable(prNumber, commentBody, tag);
            break;
        }
        case "push": {
            // Only comment on performance regression
            if (commentOnPush) {
                await commentToCommit(github.context.sha, commentBody);
            }
            break;
        }
        default:
            throw Error(`event not supported ${github.context.eventName}`);
    }
}
//# sourceMappingURL=index.js.map