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

// Standard HTML metadata names
export type MetaName =
    | "application-name"
    | "author"
    | "color-scheme"
    | "creator"
    | "description"
    | "generator"
    | "googlebot"
    | "keywords"
    | "publisher"
    | "referrer"
    | "robots"
    | "theme-color"
    | "viewport";

// Standard HTTP-equivalent metadata values
export type MetaHttpEquiv =
    | "content-security-policy"
    | "content-type"
    | "default-style"
    | "refresh";

// Builder for meta elements
export class MetaBuilder extends ElementBuilder<"meta"> {
    constructor() {
        super("meta");
    }

    // Specifies a name for the metadata
    name(value: Maybe<MetaName>): this {
        return this.attribute("name", value);
    }

    // Specifies the character encoding for the HTML document
    charset(value: Maybe<string>): this {
        return this.attribute("charset", value);
    }

    // Specifies the value associated with the http-equiv or name attribute
    content(value: Maybe<string>): this {
        return this.attribute("content", value);
    }

    // Provides an HTTP header for the information/value of the content attribute
    httpEquiv(value: Maybe<MetaHttpEquiv>): this {
        return this.attribute("http-equiv", value);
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
