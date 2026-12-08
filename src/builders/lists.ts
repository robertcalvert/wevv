// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { StandardElementBuilder } from "./element.js";

// Represents the valid numbering styles for ordered lists
export type OrderedListType =
    | "1"
    | "a"
    | "A"
    | "i"
    | "I";

// Builder for ordered list elements
export class OrderedListBuilder extends StandardElementBuilder<"ol"> {
    constructor() {
        super("ol");
    }

    // Sets the numbering style of the list
    type(value: Maybe<OrderedListType>): this {
        return this.attribute("type", value);
    }

    // Sets the starting ordinal value of the list
    start(value: Maybe<number>): this {
        return this.attribute("start", value)
    }

    // Reverses the numbering order of the list
    reversed(value: Maybe<boolean> = true): this {
        return this.attribute("reversed", value)
    }
}

// Builder for list item elements
export class ListItemBuilder extends StandardElementBuilder<"li"> {
    constructor() {
        super("li");
    }

    // Sets the list items ordinal value
    value(value: Maybe<number>): this {
        return this.attribute("value", value)
    }
}
