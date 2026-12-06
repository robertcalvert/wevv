// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { ContainerBuilder } from "./container.js";

// Builder for script elements
export class ScriptBuilder extends ContainerBuilder<"script"> {
    constructor() {
        super("script");
    }

    // Specifies the URL of an external script file
    src(value: Maybe<string>): this {
        return this.attribute("src", value)
    }
}
