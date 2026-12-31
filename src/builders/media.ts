// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { StandardElementBuilder, VoidElementBuilder } from "./element.js";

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

// Builder for SVG elements
export class SvgBuilder extends StandardElementBuilder<"svg"> {
    constructor() {
        super("svg");
    }

    // The viewport coordinates for the current fragment
    xmlns(value: Maybe<string>): this {
        return this.attribute("xmlns", value);
    }

    // The displayed width of the rectangular viewport
    width(value: Maybe<string>): this {
        return this.attribute("width", value);
    }

    // The displayed height of the rectangular viewport
    height(value: Maybe<string>): this {
        return this.attribute("height", value);
    }

    // The viewport coordinates for the current fragment
    viewBox(value: Maybe<string>): this {
        return this.attribute("viewBox", value);
    }

    // Defines the color used to paint the element
    fill(value: Maybe<string>): this {
        return this.attribute("fill", value);
    }

    // Defines the color used to paint the outline of the shape
    stroke(value: Maybe<string>): this {
        return this.attribute("stroke", value);
    }

    // Defines the width of the stroke to be applied to the shape
    strokeWidth(value: Maybe<string>): this {
        return this.attribute("stroke-width", value);
    }

    // Defines the shape to be used at the end of open subpaths when they are stroked
    strokeLinecap(value: Maybe<string>): this {
        return this.attribute("stroke-linecap", value);
    }

    // Defines the shape to be used at the corners of paths when they are stroked
    strokeLinejoin(value: Maybe<string>): this {
        return this.attribute("stroke-linejoin", value);
    }
}
