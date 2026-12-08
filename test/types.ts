// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other, and the implementation
// is assignable to its public type.
import type { ServerResponse } from 'node:http'
import vary = require('..')
import implementation = require('../src/index')
import type { Vary } from '../src/index'

const declared: Vary = vary
const implemented: typeof vary = null as unknown as Vary
const checked: Vary = implementation
void [declared, implemented, checked]

// what @types/vary users write
declare const res: ServerResponse
const nothing: void = vary(res, 'Origin')
vary(res, ['Origin', 'User-Agent'])
const header: string = vary.append('Accept, User-Agent', 'Origin')
const fromArray: string = vary.append('', ['Origin', 'User-Agent'])
void [nothing, header, fromArray]

// @ts-expect-error a response, not a string
vary('Accept', 'Origin')
// @ts-expect-error the field is required
vary(res)
// @ts-expect-error a field, not a number
vary(res, 42)
// @ts-expect-error a header string, not an array
vary.append(['Accept'], 'Origin')
// @ts-expect-error the field is required
vary.append('Accept')
// @ts-expect-error it returns nothing
const notVoid: string = vary(res, 'Origin')
void notVoid
