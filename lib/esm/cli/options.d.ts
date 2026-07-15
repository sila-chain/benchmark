import { Options } from "yargs";
import { StorageOptions, BenchmarkOpts, FileCollectionOptions } from "../types.js";
export declare const optionsDefault: {
    historyLocalPath: string;
    historyCacheKey: string;
};
type CLIFileCollectionOptions = Omit<FileCollectionOptions, "spec">;
type CLIStorageOptions = StorageOptions;
type CLIBenchmarkOptions = Omit<BenchmarkOpts, "only" | "skip" | "noThreshold">;
type ICliCommandOptions<OwnArgs> = Required<{
    [key in keyof OwnArgs]: Options;
}>;
export type CLIOptions = CLIFileCollectionOptions & CLIStorageOptions & CLIBenchmarkOptions;
export declare const fileCollectionOptions: ICliCommandOptions<CLIFileCollectionOptions>;
export declare const storageOptions: ICliCommandOptions<CLIStorageOptions>;
export declare const benchmarkOptions: ICliCommandOptions<CLIBenchmarkOptions>;
export {};
//# sourceMappingURL=options.d.ts.map