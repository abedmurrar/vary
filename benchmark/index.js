'use strict'

// The fork against vary 1.1.2 on the same calls: operations per second for
// each, and the ratio. Run with `npm run bench`. CI writes the table to the
// job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('vary-1.1.2')

// vary(res, field) on a response whose Vary header starts as `header`
const cases = {
  'no existing header': { header: undefined, field: 'Accept-Encoding' },
  'an existing list': { header: 'Accept, Accept-Language, Origin', field: 'Accept-Encoding' },
  'a duplicate field': { header: 'Accept, Accept-Encoding, Origin', field: 'accept-encoding' }
}

// a response with only what vary() uses
function createRes(header) {
  const headers = { vary: header }
  return {
    getHeader: (name) => headers[name.toLowerCase()],
    setHeader: (name, value) => {
      headers[name.toLowerCase()] = value
    }
  }
}

async function main() {
  // the same results first
  for (const { header, field } of Object.values(cases)) {
    const a = createRes(header)
    const b = createRes(header)
    fork(a, field)
    reference(b, field)
    if (a.getHeader('Vary') !== b.getHeader('Vary')) {
      throw new Error('different results for ' + JSON.stringify({ header, field }))
    }
  }

  const rows = []
  for (const [name, { header, field }] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.1.2', () => reference(createRes(header), field))
    bench.add('fork', () => fork(createRes(header), field))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| vary(res, field) with | 1.1.2 (ops/s) | fork (ops/s) | fork / 1.1.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
