declare const colors: {
    pass: number;
    fail: number;
    brightPass: number;
    brightFail: number;
    brightYellow: number;
    pending: number;
    suite: number;
    errorTitle: number;
    errorMessage: number;
    errorStack: number;
    checkmark: number;
    fast: number;
    medium: number;
    slow: number;
    green: number;
    light: number;
    diffGutter: number;
    diffAdded: number;
    diffRemoved: number;
    diffAddedInline: string;
    diffRemovedInline: string;
};
export declare const symbols: {
    ok: string;
    err: string;
    dot: string;
    comma: string;
    bang: string;
};
export declare function color(type: keyof typeof colors, str: string): string;
export declare function consoleLog(...args: unknown[]): void;
export {};
//# sourceMappingURL=output.d.ts.map