#!/usr/bin/env node
/**
 * Fidelity gate comparison (plan Task 20).
 *
 * Diffs tests/visual/baseline/<viewport>/<region>.png
 * against tests/visual/candidate/<viewport>/<region>.png
 * with pixelmatch, reports the percentage of differing
 * pixels per region, and writes the highlight image to
 * tests/visual/diff/. Exits non-zero when any region
 * exceeds the threshold (default 1%; override with
 * --max-diff=0.5).
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const args = process.argv.slice(2)
const maxDiffArg = args.find((arg) => arg.startsWith('--max-diff='))
const maxDiffPercent = maxDiffArg
  ? Number.parseFloat(maxDiffArg.split('=')[1])
  : 1.0

const baselineDir = resolve('tests/visual/baseline')
const candidateDir = resolve('tests/visual/candidate')
const diffDir = resolve('tests/visual/diff')

if (!existsSync(baselineDir)) {
  console.error('missing baseline: tests/visual/baseline — capture it with CAPTURE_TARGET=baseline')
  process.exit(2)
}

const report = []
let worst = 0

for (const viewport of readdirSync(baselineDir)) {
  for (const region of readdirSync(join(baselineDir, viewport))) {
    const label = `${viewport}/${region}`
    const baselinePath = join(baselineDir, viewport, region)
    const candidatePath = join(candidateDir, viewport, region)
    if (!existsSync(candidatePath)) {
      report.push(`✗ ${label}: candidate screenshot missing`)
      worst = 100
      continue
    }

    const baseline = PNG.sync.read(readFileSync(baselinePath))
    const candidate = PNG.sync.read(readFileSync(candidatePath))
    if (
      baseline.width !== candidate.width ||
      baseline.height !== candidate.height
    ) {
      report.push(
        `✗ ${label}: size mismatch ${baseline.width}×${baseline.height} vs ${candidate.width}×${candidate.height}`,
      )
      worst = 100
      continue
    }

    const { width, height } = baseline
    const diff = new PNG({ width, height })
    const differingPixels = pixelmatch(
      baseline.data,
      candidate.data,
      diff.data,
      width,
      height,
      { threshold: 0.1 },
    )
    const percent = (differingPixels / (width * height)) * 100
    worst = Math.max(worst, percent)

    const diffPath = join(diffDir, viewport, region)
    mkdirSync(join(diffPath, '..'), { recursive: true })
    writeFileSync(diffPath, PNG.sync.write(diff))

    report.push(
      `${percent <= maxDiffPercent ? '✓' : '✗'} ${label}: ${percent.toFixed(3)}% differing (${differingPixels.toLocaleString()} px)`,
    )
  }
}

console.log(report.join('\n'))
console.log(`\nmax allowed: ${maxDiffPercent}%   worst region: ${worst.toFixed(3)}%`)
if (worst > maxDiffPercent) {
  console.error('FIDELITY GATE FAILED — diff images in tests/visual/diff/')
  process.exit(1)
}
console.log('FIDELITY GATE PASSED')
