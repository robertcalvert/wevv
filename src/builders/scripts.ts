// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { StandardElementBuilder } from "./element.js";

// Builder for script elements
export class ScriptBuilder extends StandardElementBuilder<"script"> {
    constructor() {
        super("script");
    }

    // Specifies the URL of an external script file
    src(value: Maybe<string>): this {
        return this.attribute("src", value)
    }
}
