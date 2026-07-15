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
exports.getCurrentBranch = getCurrentBranch;
const github = __importStar(require("@actions/github"));
const index_js_1 = require("../utils/index.js");
const context_js_1 = require("../github/context.js");
const shell_js_1 = require("./shell.js");
async function getCurrentBranch() {
    if ((0, context_js_1.isGaRun)()) {
        switch (github.context.eventName) {
            case "pull_request": {
                const eventData = (0, index_js_1.getGithubEventData)();
                return eventData.pull_request.head.ref; // base.ref is already parsed
            }
            case "push": {
                return (0, index_js_1.parseBranchFromRef)(github.context.ref);
            }
        }
    }
    const refStr = github.context.ref || (await (0, shell_js_1.shell)("git symbolic-ref HEAD"));
    return (0, index_js_1.parseBranchFromRef)(refStr);
}
//# sourceMappingURL=currentBranch.js.map