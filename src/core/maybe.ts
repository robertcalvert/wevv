// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

// A value of type T that may be conditionally omitted
export type Maybe<T> =
    | T
    | false
    | null
    | undefined;

// A value of type T that may be an array of recursively nested values
export type MaybeArray<T> = Maybe<
    | T
    | MaybeArray<T>[]
>;
