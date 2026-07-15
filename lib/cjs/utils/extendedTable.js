"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtendedTable = void 0;
const cli_table3_1 = __importDefault(require("cli-table3"));
class ExtendedTable extends cli_table3_1.default {
    constructor(options) {
        super(options);
    }
    /**
     * Render the table as HTML
     */
    toHTML() {
        let html = "\n\n<table>\n";
        if (this.options.head && this.options.head.length > 0) {
            html += "<thead>\n<tr>\n";
            for (const cell of this.options.head) {
                if (typeof cell === "object" && cell !== null) {
                    const { content, colSpan, rowSpan } = cell;
                    const colSpanAttr = colSpan ? ` colspan="${colSpan}"` : "";
                    const rowSpanAttr = rowSpan ? ` rowspan="${rowSpan}"` : "";
                    html += `    <th${colSpanAttr}${rowSpanAttr}>${content}</th>\n`;
                }
                else {
                    html += `    <th>${cell}</th>\n`;
                }
            }
            html += "</tr>\n</thead>\n";
        }
        html += "<tbody>\n";
        for (const row of this) {
            html += "  <tr>\n";
            for (const cell of row) {
                if (typeof cell === "object" && cell !== null) {
                    const { content, colSpan, rowSpan } = cell;
                    const colSpanAttr = colSpan ? ` colspan="${colSpan}"` : "";
                    const rowSpanAttr = rowSpan ? ` rowspan="${rowSpan}"` : "";
                    html += `    <td${colSpanAttr}${rowSpanAttr}>${content}</td>\n`;
                }
                else {
                    html += `    <td>${cell}</td>\n`;
                }
            }
            html += "  </tr>\n";
        }
        html += "</tbody>\n";
        html += "</table>\n\n";
        return html;
    }
}
exports.ExtendedTable = ExtendedTable;
//# sourceMappingURL=extendedTable.js.map