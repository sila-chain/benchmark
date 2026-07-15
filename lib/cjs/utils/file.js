"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readJson = readJson;
exports.writeJson = writeJson;
exports.fromCsv = fromCsv;
exports.toCsv = toCsv;
exports.toCsvMetadata = toCsvMetadata;
exports.collectFiles = collectFiles;
exports.sortFiles = sortFiles;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const glob_1 = require("glob");
const sync_1 = require("csv-parse/sync");
const sync_2 = require("csv-stringify/sync");
function readJson(filepath) {
    const jsonStr = node_fs_1.default.readFileSync(filepath, "utf8");
    let json;
    try {
        json = JSON.parse(jsonStr);
    }
    catch (e) {
        throw Error(`Error parsing JSON ${filepath}: ${e.message}`);
    }
    // TODO: Validate schema
    return json;
}
function writeJson(filepath, json) {
    const jsonStr = JSON.stringify(json, null, 2);
    node_fs_1.default.writeFileSync(filepath, jsonStr);
}
function fromCsv(str) {
    const { csv, metadata } = splitCsvMetadata(str);
    return {
        data: (0, sync_1.parse)(csv, { columns: true, cast: true }),
        metadata,
    };
}
function toCsv(data, metadata) {
    // Support Embedded Metadata https://www.w3.org/TR/tabular-data-model/#embedded-metadata
    const csv = (0, sync_2.stringify)(data, { header: true });
    if (metadata) {
        const metadataStr = toCsvMetadata(metadata);
        return `${metadataStr}\n${csv}`;
    }
    else {
        return csv;
    }
}
// CSV metadata
function toCsvMetadata(metadata) {
    return Object.entries(metadata)
        .map(([key, value]) => `#,${key},${value}`)
        .join("\n");
}
/**
 * Embedded Metadata https://www.w3.org/TR/tabular-data-model/#embedded-metadata
 */
function splitCsvMetadata(str) {
    const metadata = {};
    const rows = str.trim().split("\n");
    let i = 0;
    for (i = 0; i < rows.length; i++) {
        const row = rows[i];
        if (row.startsWith("#")) {
            const [key, value] = row.slice(2).split(",");
            metadata[key] = value;
        }
        else {
            break;
        }
    }
    return { csv: rows.slice(i).join("\n"), metadata };
}
async function collectFiles({ spec, extension, ignore, recursive }) {
    const matchedFiles = new Set();
    const unmatchedFiles = [];
    // Normalize extensions to ensure leading dots
    const normalizedExtensions = extension.map((ext) => (ext.startsWith(".") ? ext : `.${ext}`));
    for (const pattern of spec) {
        const files = await (0, glob_1.glob)(pattern, {
            ignore,
            nodir: true,
            cwd: process.cwd(),
            absolute: true,
            follow: recursive,
        });
        for (const file of files) {
            if (normalizedExtensions.includes(node_path_1.default.extname(file))) {
                matchedFiles.add(file);
            }
            else {
                unmatchedFiles.push(file);
            }
        }
    }
    return {
        files: Array.from(matchedFiles),
        unmatchedFiles,
    };
}
function sortFiles(files) {
    const collator = new Intl.Collator(undefined, {
        numeric: true,
        sensitivity: "base",
    });
    return files.sort(collator.compare);
}
//# sourceMappingURL=file.js.map