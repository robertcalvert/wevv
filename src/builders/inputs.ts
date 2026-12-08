// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { VoidElementBuilder } from "./element.js";

// Represents the valid input types
export type InputType =
    | "button"
    | "checkbox"
    | "color"
    | "date"
    | "datetime-local"
    | "email"
    | "file"
    | "hidden"
    | "image"
    | "month"
    | "number"
    | "password"
    | "radio"
    | "range"
    | "reset"
    | "search"
    | "submit"
    | "tel"
    | "text"
    | "time"
    | "url"
    | "week";

// Builder for input elements
export class InputBuilder extends VoidElementBuilder<"input"> {
    constructor() {
        super("input");
    }

    // Specifies the name of the input
    name(value: Maybe<string>): this {
        return this.attribute("name", value);
    }

    // Specifies the type of input to display
    type(value: Maybe<InputType>): this {
        return this.attribute("type", value);
    }

    // Specifies the value of an input
    value(value: Maybe<string | number>): this {
        return this.attribute("value", value);
    }

    // Specifies whether the input is checked by default
    checked(value: Maybe<boolean> = true): this {
        return this.attribute("checked", value);
    }

    // Specifies a short hint that describes the expected value of an input
    placeholder(value: Maybe<string>): this {
        return this.attribute("placeholder", value);
    }

    // Specifies that an input must be filled out before submitting the form
    required(value: Maybe<boolean> = true): this {
        return this.attribute("required", value);
    }

    // Specifies that an input should be disabled
    disabled(value: Maybe<boolean> = true): this {
        return this.attribute("disabled", value);
    }

    // Specifies that an input field is read-only
    readonly(value: Maybe<boolean> = true): this {
        return this.attribute("readonly", value);
    }

    // Specifies whether multiple values can be selected or entered
    multiple(value: Maybe<boolean> = true): this {
        return this.attribute("multiple", value);
    }
}
