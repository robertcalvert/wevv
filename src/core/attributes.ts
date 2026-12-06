// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

// Regular expression used to validate HTML attribute names
export const ATTRIBUTE_NAME = /^[a-zA-Z_][a-zA-Z0-9:._-]*$/;

// Supported attribute values
export type AttributeValue =
    | string
    | true;

// Map of attribute names to their values
export type Attributes = Record<string, AttributeValue>;

// Accepted values when setting an attribute
export type AttributeInput =
    | AttributeValue
    | false
    | number
    | null
    | undefined
    | string[];
