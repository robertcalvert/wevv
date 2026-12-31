// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe, MaybeArray } from "../core/maybe.js";

import { StandardElementBuilder } from "./element.js";

// Represents the valid scope values for table header cells
export type TableHeaderScope =
    | "row"             // Applies the header to the current row
    | "col"             // Applies the header to the current column
    | "rowgroup"        // Applies the header to the current row group
    | "colgroup";       // Applies the header to the current column group

// Builder for table header cell elements
export class TableHeaderBuilder extends StandardElementBuilder<"th"> {
    constructor() {
        super("th");
    }

    // Specifies an abbreviated version of the content in a header cell
    abbr(value: Maybe<string>): this {
        return this.attribute("abbr", value);
    }

    // Specifies the number of columns a header cell should span
    colSpan(value: Maybe<number>): this {
        return this.attribute("colspan", value);
    }

    // Specifies the number of rows a header cell should span
    rowSpan(value: Maybe<number>): this {
        return this.attribute("rowspan", value);
    }

    // Specifies one or more header cells a cell is related to
    headers(...values: MaybeArray<string>[]): this {
        return this.attribute("headers", this.flatten(...values));
    }

    // Specifies whether a header cell is a header for a column, row, or group of columns or rows
    scope(value: Maybe<TableHeaderScope>): this {
        return this.attribute("scope", value);
    }
}

// Builder for table data cell elements
export class TableDataBuilder extends StandardElementBuilder<"td"> {
    constructor() {
        super("td");
    }

    // Specifies the number of columns a cell should span
    colSpan(value: Maybe<number>): this {
        return this.attribute("colspan", value);
    }

    // Sets the number of rows a cell should span
    rowSpan(value: Maybe<number>): this {
        return this.attribute("rowspan", value);
    }

    // Specifies one or more header cells a cell is related to
    headers(...values: MaybeArray<string>[]): this {
        return this.attribute("headers", this.flatten(...values));
    }
}
