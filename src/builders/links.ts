// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe, MaybeArray } from "../core/maybe.js";

import { StandardElementBuilder, VoidElementBuilder } from "./element.js";

import type { CrossOrigin } from "../types/attributes.js";

// Standard browsing context targets
export type Target =
    | "_blank"      // A new browsing context or tab
    | "_parent"     // The parent browsing context
    | "_self"       // The current browsing context
    | "_top";       // The topmost browsing context

// Builder for anchor elements
export class AnchorBuilder extends StandardElementBuilder<"a"> {
    constructor() {
        super("a");
    }

    // Specifies the URL of the page the link goes to
    href(value: Maybe<string>): this {
        return this.attribute("href", value)
    }

    // Specifies where to open the linked document
    target(value: Maybe<Target>): this {
        return this.attribute("target", value);
    }
}

// Builder for link elements
export class LinkBuilder extends VoidElementBuilder<"link"> {
    constructor() {
        super("link");
    }

    // Specifies the relationship between the current document and the linked resource
    rel(value: Maybe<string>): this {
        return this.attribute("rel", value);
    }

    // Specifies the location of the linked resource
    href(value: Maybe<string>): this {
        return this.attribute("href", value);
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
