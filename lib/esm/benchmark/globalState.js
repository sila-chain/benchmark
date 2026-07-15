import Debug from "debug";
const debug = Debug("@sila-chain/benchmark/state");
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
export const store = {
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