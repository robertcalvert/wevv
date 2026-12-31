// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { ElementNode, ElementChild } from "../core/node.js";
import type { AttributeInput, Attributes } from "../core/attributes.js";

import type { Maybe, MaybeArray } from "../core/maybe.js";

import { ATTRIBUTE_NAME } from "../core/attributes.js";
import { isElementNode } from "../core/node.js";

import { renderClosingTag, renderOpeningTag } from "../renderer/element.js";
import { renderChildren } from "../renderer/children.js";

// Base builder for elements, providing shared functionality
export abstract class ElementBuilder<T extends string> implements ElementNode {
    // Attributes assigned to this element
    protected attrs: Attributes = {};

    // Creates a new element builder
    constructor(public readonly tag: T) { }

    // Specifies a unique id for an element
    id(value: Maybe<string>): this {
        return this.attribute("id", value);
    }

    // Specifies the language of the elements content
    lang(value: Maybe<string>): this {
        return this.attribute("lang", value);
    }

    // Defines the semantic meaning of the elements content
    role(value: Maybe<string>): this {
        return this.attribute("role", value);
    }

    // Specifies an inline CSS style for an element
    style(value: Maybe<string>): this {
        return this.attribute("style", value);
    }

    // Specifies one or more class names for an element
    class(...values: MaybeArray<string>[]): this {
        return this.attribute("class", this.flatten(...values));
    }

    // Sets an arbitrary HTML attribute
    attr(name: string, value: AttributeInput): this {
        // Validate the attribute name
        if (!ATTRIBUTE_NAME.test(name)) {
            throw new Error(`Invalid HTML attribute name: ${name}`);
        }

        return this.attribute(name.toLowerCase(), value);
    }

    // Sets an attribute on a new element instance
    protected attribute(name: string, value: AttributeInput): this {
        const clone = this.clone()

        // Remove the attribute when the value is null, undefined or false
        if (value == null || value === false) {
            delete clone.attrs[name];
            return clone;
        }

        // Join string values into a single space separated string
        if (Array.isArray(value)) {
            value = value
                .flatMap(v => typeof v === "string" ? [v.trim()] : [])
                .filter(Boolean)
                .join(" ");

            // Remove the attribute when no valid values remain
            if (!value) {
                delete clone.attrs[name];
                return clone;
            }
        }

        // Store the attribute value
        clone.attrs[name] = typeof value === "number"
            ? String(value)
            : value;

        return clone;
    }

    // Flattens recursively nested values into a flat array
    protected flatten<T>(...values: MaybeArray<T>[]): T[] {
        // Collect valid values into a flat array
        const items: T[] = [];

        // Recursively process each value
        const add = (value: MaybeArray<T>): void => {
            if (Array.isArray(value)) {
                value.forEach(add); // Recurse into nested arrays

            } else if (value !== false && value != null) {
                items.push(value);
            }
        };

        // Process all the values
        values.forEach(add);

        return items;
    }

    // Renders the element
    abstract render(): string;

    // Creates a new instance with an independent attribute collection
    protected clone(): this {
        return Object.assign(
            Object.create(Object.getPrototypeOf(this)),
            this,
            { attrs: { ...this.attrs } }
        );
    }
}

// Builder for void elements, which cannot contain child nodes
export class VoidElementBuilder<T extends string> extends ElementBuilder<T> {
    // Renders the void element (opening tag only)
    override render(): string {
        return renderOpeningTag(this.tag, this.attrs);
    }
}

// Builder for elements that can contain child nodes
export class StandardElementBuilder<T extends string> extends ElementBuilder<T> {
    // Child nodes belonging to this element
    protected children: ElementChild[] = [];

    // Appends child nodes to a new element instance
    append(...children: ElementChild[]): this {
        const clone = this.clone();

        appendChildren(clone.children, children);
        return clone;
    }

    // Renders the opening tag, children and closing tag
    override render(): string {
        return (
            renderOpeningTag(this.tag, this.attrs) +
            renderChildren(this.children) +
            renderClosingTag(this.tag)
        );
    }

    // Creates a new instance with an independent child collection
    protected override clone(): this {
        return Object.assign(super.clone(), {
            children: [...this.children]
        });;
    }
}

// Adds child nodes to a target collection
export function appendChildren(target: ElementChild[], children: readonly ElementChild[]): void {
    for (const child of children) {
        if (child === false || child == null) continue; // Drop conditionals

        if (Array.isArray(child)) {
            appendChildren(target, child); // Recurse into nested arrays
            continue;
        }

        target.push(isElementNode(child) ? child : String(child));
    }
}
