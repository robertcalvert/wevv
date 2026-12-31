// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import { StandardElementBuilder } from "./element.js";

import type { Maybe } from "../core/maybe.js";

// Represents the valid button types
export type ButtonType =
    | "button"
    | "submit"
    | "reset";

// Builder for list item elements
export class ButtonBuilder extends StandardElementBuilder<"button"> {
    constructor() {
        super("button");
    }

    // Specifies the name of the button
    name(value: Maybe<string>): this {
        return this.attribute("name", value);
    }

    // Specifies the type of button
    type(value: Maybe<ButtonType>): this {
        return this.attribute("type", value);
    }

    // Specifies an initial value for the button
    value(value: Maybe<string | number>): this {
        return this.attribute("value", value);
    }

    // Specifies that a button should be disabled
    disabled(value: Maybe<boolean> = true): this {
        return this.attribute("disabled", value);
    }

}
