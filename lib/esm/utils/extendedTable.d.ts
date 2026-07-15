import CliTable3, { TableConstructorOptions } from "cli-table3";
export type { CellValue, CellOptions } from "cli-table3";
export declare class ExtendedTable extends CliTable3 {
    constructor(options?: TableConstructorOptions);
    /**
     * Render the table as HTML
     */
    toHTML(): string;
}
//# sourceMappingURL=extendedTable.d.ts.map