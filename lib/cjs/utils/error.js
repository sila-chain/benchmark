"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extendError = extendError;
function extendError(e, prefix) {
    e.message = `${prefix}: ${e.message}`;
    return e;
}
//# sourceMappingURL=error.js.map