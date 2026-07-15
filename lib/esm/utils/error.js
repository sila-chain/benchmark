export function extendError(e, prefix) {
    e.message = `${prefix}: ${e.message}`;
    return e;
}
//# sourceMappingURL=error.js.map