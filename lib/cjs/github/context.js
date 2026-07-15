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
exports.isGaRun = isGaRun;
exports.getContext = getContext;
const github = __importStar(require("@actions/github"));
function isGaRun() {
    return Boolean(github.context.eventName);
}
let context = null;
function getContext() {
    const githubToken = process.env.GITHUB_TOKEN;
    const repo = github.context.repo;
    if (!githubToken)
        throw Error("ENV GITHUB_TOKEN not set");
    if (!repo)
        throw Error("Empty github.context.payload.repository");
    if (context === null) {
        context = {
            repo,
            octokit: github.getOctokit(githubToken),
        };
    }
    return context;
}
//# sourceMappingURL=context.js.map