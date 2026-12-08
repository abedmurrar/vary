// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/vary 1.1 (DefinitelyTyped, MIT), so code
// typed against @types/vary compiles unchanged.

import type { ServerResponse } from 'node:http'

export = vary

/**
 * Add the given header `field` to the `Vary` response header of `res`:
 * a single field, a `Vary` header string, or an array of fields. A field
 * already listed (compared case-insensitively) keeps its place.
 */
declare function vary(res: ServerResponse, field: string | string[]): void

declare namespace vary {
  /**
   * Add the given header `field` to the `Vary` header string `header`,
   * and return the new header string.
   */
  function append(header: string, field: string | string[]): string
}
