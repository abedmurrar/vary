1.1.3-fork.0 / unreleased
=========================

  * Fork of vary 1.1.2 at abedmurrar/vary, with the same behaviour
    (jshttp/vary, by Douglas Christopher Wilson and contributors, MIT License)
  * Strict TypeScript in `src/`, compiled to CommonJS, with hand-written `index.d.ts`
    in the shape of `@types/vary`
  * `import` sees the same names as in 1.1.2 (`append`, `default` and
    `module.exports`, no `__esModule`)
  * Requires Node.js 22 or newer
  * No `var`: `const` and `let` (Biome's `noVar` rule)
  * Tests on `node:test`, without supertest or a server, plus a differential
    test against vary 1.1.2 on random scripts of calls on logged responses
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, benchmark

1.1.2 / 2017-09-23
==================

  * perf: improve header token parsing speed

1.1.1 / 2017-03-20
==================

  * perf: hoist regular expression

1.1.0 / 2015-09-29
==================

  * Only accept valid field names in the `field` argument
    - Ensures the resulting string is a valid HTTP header value

1.0.1 / 2015-07-08
==================

  * Fix setting empty header from empty `field`
  * perf: enable strict mode
  * perf: remove argument reassignments

1.0.0 / 2014-08-10
==================

  * Accept valid `Vary` header string as `field`
  * Add `vary.append` for low-level string manipulation
  * Move to `jshttp` orgainzation

0.1.0 / 2014-06-05
==================

  * Support array of fields to set

0.0.0 / 2014-06-04
==================

  * Initial release
