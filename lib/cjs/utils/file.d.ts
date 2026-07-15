import { FileCollectionOptions } from "../types.js";
type CsvMetadata = Record<string, string>;
type CsvData = any[];
export declare function readJson<T>(filepath: string): T;
export declare function writeJson<T>(filepath: string, json: T): void;
export declare function fromCsv<T extends CsvData>(str: string): {
    data: T;
    metadata: CsvMetadata;
};
export declare function toCsv<T extends CsvData>(data: T, metadata?: CsvMetadata): string;
export declare function toCsvMetadata(metadata: Record<string, string>): string;
export declare function collectFiles({ spec, extension, ignore, recursive }: FileCollectionOptions): Promise<{
    files: string[];
    unmatchedFiles: string[];
}>;
export declare function sortFiles(files: string[]): string[];
export {};
//# sourceMappingURL=file.d.ts.map