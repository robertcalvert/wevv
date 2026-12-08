// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { VoidElementBuilder } from "./element.js";

// Represents the image loading behavior
export type ImageLoadingType =
    | "eager"                   // Loads the image immediately
    | "lazy";                   // Defers loading until the image approaches the viewport

// Builder for image elements
export class ImageBuilder extends VoidElementBuilder<"img"> {
    constructor() {
        super("img");
    }

    // Specifies the URL of the image
    src(value: Maybe<string>): this {
        return this.attribute("src", value);
    }

    // Specifies alternative text for the image
    alt(value: Maybe<string>): this {
        return this.attribute("alt", value);
    }

    // Specifies the image width
    width(value: Maybe<number>): this {
        return this.attribute("width", value);
    }

    // Specifies the image height
    height(value: Maybe<number>): this {
        return this.attribute("height", value);
    }

    // Specifies how the browser should load the image
    loading(value: Maybe<ImageLoadingType>): this {
        return this.attribute("loading", value);
    }
}
