"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.itBench = exports.setBenchmarkOptions = exports.setBenchOpts = exports.bench = exports.afterEach = exports.afterAll = exports.beforeAll = exports.beforeEach = exports.describe = void 0;
var runner_1 = require("@vitest/runner");
Object.defineProperty(exports, "describe", { enumerable: true, get: function () { return runner_1.suite; } });
Object.defineProperty(exports, "beforeEach", { enumerable: true, get: function () { return runner_1.beforeEach; } });
Object.defineProperty(exports, "beforeAll", { enumerable: true, get: function () { return runner_1.beforeAll; } });
Object.defineProperty(exports, "afterAll", { enumerable: true, get: function () { return runner_1.afterAll; } });
Object.defineProperty(exports, "afterEach", { enumerable: true, get: function () { return runner_1.afterEach; } });
var index_js_1 = require("./benchmark/index.js");
Object.defineProperty(exports, "bench", { enumerable: true, get: function () { return index_js_1.bench; } });
Object.defineProperty(exports, "setBenchOpts", { enumerable: true, get: function () { return index_js_1.setBenchOpts; } });
Object.defineProperty(exports, "setBenchmarkOptions", { enumerable: true, get: function () { return index_js_1.setBenchmarkOptions; } });
const index_js_2 = require("./benchmark/index.js");
/**
 * @deprecated We recommend to use `bench` instead.
 */
exports.itBench = index_js_2.bench;
//# sourceMappingURL=index.js.map