// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe, MaybeArray } from "../core/maybe.js";

import { StandardElementBuilder } from "./element.js";

import type { CrossOrigin } from "../types/attributes.js";

// Builder for script elements
export class ScriptBuilder extends StandardElementBuilder<"script"> {
    constructor() {
        super("script");
    }

    // Specifies the URL of an external script file
    src(value: Maybe<string>): this {
        return this.attribute("src", value)
    }

    // Specifies the media type of the script
    type(value: Maybe<string>): this {
        return this.attribute("type", value)
    }

    // Specifies one or more integrity hashes for the linked resource
    integrity(...values: MaybeArray<string>[]): this {
        return this.attribute("integrity", this.flatten(...values));
    }

    // Specifies the cross-origin request mode
    crossorigin(value: Maybe<CrossOrigin>): this {
        return this.attribute("crossorigin", value);
    }
}
