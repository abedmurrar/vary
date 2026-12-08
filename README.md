# vary

[![CI][ci-image]][ci-url]

Manipulate the HTTP Vary header

## This fork

This is [abedmurrar/vary](https://github.com/abedmurrar/vary), a fork of
[jshttp/vary](https://github.com/jshttp/vary) used by
[abedmurrar/express](https://github.com/abedmurrar/express). It behaves
exactly as vary 1.1.2 does (a differential test runs random scripts of
`vary()` calls on logged response objects, with random existing headers
and fields, and random `vary.append()` calls, and compares every result,
error and operation on the response), and differs only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only), with
    a hand-written `index.d.ts` in the shape of `@types/vary`
  * Node.js 22 or newer
  * tests on `node:test`, with 100% coverage, and a benchmark against 1.1.2

It is not published to npm: abedmurrar/express vendors it.

## Installation

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```sh
$ npm install vary
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

```js
const vary = require('vary')
```

### vary(res, field)

Adds the given header `field` to the `Vary` response header of `res`.
This can be a string of a single field, a string of a valid `Vary`
header, or an array of multiple fields.

This will append the header if not already listed, otherwise leaves
it listed in the current location.

```js
// Append "Origin" to the Vary header of the response
vary(res, 'Origin')
```

### vary.append(header, field)

Adds the given header `field` to the `Vary` response header string `header`.
This can be a string of a single field, a string of a valid `Vary` header,
or an array of multiple fields.

This will append the header if not already listed, otherwise leaves
it listed in the current location. The new header string is returned.

```js
// Get header string appending "Origin" to "Accept, User-Agent"
vary.append('Accept, User-Agent', 'Origin')
```

## Examples

### Updating the Vary header when content is based on it

```js
const http = require('http')
const vary = require('vary')

http.createServer(function onRequest (req, res) {
  // about to user-agent sniff
  vary(res, 'User-Agent')

  const ua = req.headers['user-agent'] || ''
  const isMobile = /mobi|android|touch|mini/i.test(ua)

  // serve site, depending on isMobile
  res.setHeader('Content-Type', 'text/html')
  res.end('You are (probably) ' + (isMobile ? '' : 'not ') + 'a mobile user')
})
```

## Testing

```sh
$ npm test
$ npm run lint
$ npm run typecheck
```

## Benchmark

`npm run bench` compares this fork with vary 1.1.2 on the same `vary()`
calls: no existing header, an existing list, and a duplicate field
(tinybench). CI runs it on every pull request and writes the table to the
job summary.

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/vary/actions/workflows/ci.yml/badge.svg?branch=1.x
[ci-url]: https://github.com/abedmurrar/vary/actions/workflows/ci.yml
