export declare function extendError(e: Error, prefix: string): Error;
export interface FsError extends Error {
    code: "ENOENT";
}
export interface AwsError extends Error {
    code: "NoSuchKey";
}
//# sourceMappingURL=error.d.ts.map