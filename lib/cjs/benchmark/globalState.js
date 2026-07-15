"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
const debug_1 = __importDefault(require("debug"));
const debug = (0, debug_1.default)("@sila-chain/benchmark/state");
/**t
 * Map of results by root suite.
 */
const results = new Map();
/**
 * Global opts from CLI
 */
let globalOpts;
/**
 * Map to persist options set in describe blocks
 */
const optsMap = new Map();
exports.store = {
    getResult(id) {
        return results.get(id);
    },
    setResult(id, result) {
        debug("setting result for %o", id);
        results.set(id, result);
    },
    getAllResults() {
        return [...results.values()];
    },
    getOptions(suite) {
        return optsMap.get(suite);
    },
    setOptions(suite, opts) {
        if (Object.keys(opts).length === 0)
            return;
        debug("setting options for %o with name %o %O", suite.type, suite.name, opts);
        optsMap.set(suite, opts);
    },
    removeOptions(suite) {
        debug("removing options for %o with name %o", suite.type, suite.name);
        optsMap.delete(suite);
    },
    setGlobalOptions(opts) {
        debug("setting global options %O", opts);
        globalOpts = opts;
    },
    getGlobalOptions() {
        return globalOpts;
    },
};
//# sourceMappingURL=globalState.js.map