// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import type { Maybe } from "../core/maybe.js";

import { StandardElementBuilder } from "./element.js";

import type { Target } from "./links.js";

// Represents the form submission methods
export type FormMethodType =
    | "get"                                 // Appends form data to the URL as query parameters
    | "post"                                // Sends form data in the request body
    | "dialog";                             // Closes the dialog containing the form without submitting to a server

// Represents the encoding types for form submission
export type FormEncodingType =
    | "application/x-www-form-urlencoded"   // Default encoding
    | "multipart/form-data"                 // Required for file uploads
    | "text/plain";                         // Plain-text encoding (not recommended)

// Builder for form elements
export class FormBuilder extends StandardElementBuilder<"form"> {
    constructor() {
        super("form");
    }

    // Specifies the name of the input
    name(value: Maybe<string>): this {
        return this.attribute("name", value);
    }

    // Specifies where to send the form data when a form is submitted
    action(value: Maybe<string>): this {
        return this.attribute("action", value);
    }

    // Specifies the HTTP method to use when sending form data
    method(value: Maybe<FormMethodType>): this {
        return this.attribute("method", value);
    }

    // Specifies how the form data should be encoded when submitting to the server
    // (only for method="post")
    enctype(value: Maybe<FormEncodingType>): this {
        return this.attribute("enctype", value);
    }

    // Specifies that the form should not be validated when submitted
    novalidate(value: Maybe<boolean> = true): this {
        return this.attribute("novalidate", value);
    }

    // Specifies where to display the response that is received after submitting the form
    target(value: Maybe<Target>): this {
        return this.attribute("target", value);
    }
}
