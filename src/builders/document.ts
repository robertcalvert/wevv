// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import { ContainerBuilder } from "./container.js";
import { ElementBuilder } from "./element.js";

import type { Maybe } from "../core/maybe.js";

// Builder for the HTML element
export class HtmlBuilder extends ContainerBuilder<"html"> {
    constructor() {
        super("html");
    }

    // Renders the doctype followed by the HTML element
    override render(): string {
        return `<!DOCTYPE html>${super.render()}`;
    }
}

// Builder for link elements
export class LinkBuilder extends ElementBuilder<"link"> {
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
}
