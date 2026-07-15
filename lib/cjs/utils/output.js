"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.symbols = void 0;
exports.color = color;
exports.consoleLog = consoleLog;
const log_symbols_1 = __importDefault(require("log-symbols"));
const colors = {
    pass: 90,
    fail: 31,
    brightPass: 92,
    brightFail: 91,
    brightYellow: 93,
    pending: 36,
    suite: 0,
    errorTitle: 0,
    errorMessage: 31,
    errorStack: 90,
    checkmark: 32,
    fast: 90,
    medium: 33,
    slow: 31,
    green: 32,
    light: 90,
    diffGutter: 90,
    diffAdded: 32,
    diffRemoved: 31,
    diffAddedInline: "30;42",
    diffRemovedInline: "30;41",
};
exports.symbols = {
    ok: log_symbols_1.default.success,
    err: log_symbols_1.default.error,
    dot: ".",
    comma: ",",
    bang: "!",
};
function color(type, str) {
    return "\u001b[" + colors[type] + "m" + str + "\u001b[0m";
}
function consoleLog(...args) {
    // eslint-disable-next-line no-console
    console.log(...args);
}
//# sourceMappingURL=output.js.map