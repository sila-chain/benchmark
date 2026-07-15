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
Object.defineProperty(exports, "__esModule", { value: true });
exports.postGaComment = postGaComment;
const github = __importStar(require("@actions/github"));
const index_js_1 = require("../../utils/index.js");
const octokit_js_1 = require("../octokit.js");
async function postGaComment({ commentBody, tag, commentOnPush, }) {
    switch (github.context.eventName) {
        case "pull_request": {
            const eventData = (0, index_js_1.getGithubEventData)();
            const prNumber = eventData.number;
            if (!prNumber) {
                throw Error("github event data has no PR number");
            }
            await (0, octokit_js_1.commentToPrUpdatable)(prNumber, commentBody, tag);
            break;
        }
        case "push": {
            // Only comment on performance regression
            if (commentOnPush) {
                await (0, octokit_js_1.commentToCommit)(github.context.sha, commentBody);
            }
            break;
        }
        default:
            throw Error(`event not supported ${github.context.eventName}`);
    }
}
//# sourceMappingURL=index.js.map