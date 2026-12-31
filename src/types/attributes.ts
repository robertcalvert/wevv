// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

// Specifies the cross-origin request mode
export type CrossOrigin =
    | "anonymous"           // Performs a CORS request without credentials
    | "use-credentials";    // Performs a CORS request with credentials
