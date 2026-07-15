import fs from "node:fs";
import path from "node:path";
import { glob } from "glob";
import { parse as csvParse } from "csv-parse/sync";
import { stringify as csvStringify } from "csv-stringify/sync";
export function readJson(filepath) {
    const jsonStr = fs.readFileSync(filepath, "utf8");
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
export function writeJson(filepath, json) {
    const jsonStr = JSON.stringify(json, null, 2);
    fs.writeFileSync(filepath, jsonStr);
}
export function fromCsv(str) {
    const { csv, metadata } = splitCsvMetadata(str);
    return {
        data: csvParse(csv, { columns: true, cast: true }),
        metadata,
    };
}
export function toCsv(data, metadata) {
    // Support Embedded Metadata https://www.w3.org/TR/tabular-data-model/#embedded-metadata
    const csv = csvStringify(data, { header: true });
    if (metadata) {
        const metadataStr = toCsvMetadata(metadata);
        return `${metadataStr}\n${csv}`;
    }
    else {
        return csv;
    }
}
// CSV metadata
export function toCsvMetadata(metadata) {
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
export async function collectFiles({ spec, extension, ignore, recursive }) {
    const matchedFiles = new Set();
    const unmatchedFiles = [];
    // Normalize extensions to ensure leading dots
    const normalizedExtensions = extension.map((ext) => (ext.startsWith(".") ? ext : `.${ext}`));
    for (const pattern of spec) {
        const files = await glob(pattern, {
            ignore,
            nodir: true,
            cwd: process.cwd(),
            absolute: true,
            follow: recursive,
        });
        for (const file of files) {
            if (normalizedExtensions.includes(path.extname(file))) {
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
export function sortFiles(files) {
    const collator = new Intl.Collator(undefined, {
        numeric: true,
        sensitivity: "base",
    });
    return files.sort(collator.compare);
}
//# sourceMappingURL=file.js.map