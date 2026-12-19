/**
 * Remove media from dist/ that nothing in the site actually references.
 *
 * public/ doubles as the project's asset archive — it still holds the scanned
 * catalogue pages the 119-product dataset was transcribed from, the previous
 * generation of product imagery, and a portrait hero video that was never
 * used. Vite copies all of it verbatim, so a build weighs ~84 MB of which
 * ~65 MB is never requested by a visitor.
 *
 * This prunes the built output only. public/ is left intact, so nothing is
 * lost and the next build can still reach everything.
 *
 * Deliberately conservative: it only ever deletes from media/, images/ and
 * videos/, and it keeps every extension variant of a referenced path, because
 * <picture> resolves .webp from a .jpg source at runtime rather than through
 * an import the scanner could see.
 */
import { readdir, readFile, stat, unlink, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'src')
const DIST = path.join(ROOT, 'dist')
const MEDIA_DIRS = ['media', 'images', 'videos']
const ASSET_RE = /['"(`]\/((?:media|images|videos)\/[^'"`)\s]+)/g

async function walk(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...await walk(p))
    else out.push(p)
  }
  return out
}

async function collectReferences() {
  const refs = new Set()
  const files = [
    ...(await walk(SRC)).filter((f) => /\.(ts|tsx|css|html)$/.test(f)),
    path.join(ROOT, 'index.html'),
  ]
  for (const f of files) {
    const text = await readFile(f, 'utf8')
    for (const m of text.matchAll(ASSET_RE)) refs.add(m[1])
  }

  // Keep every extension sibling: Img swaps .jpg -> .webp at runtime, and a
  // <picture> source is never visible to a static scan.
  const expanded = new Set()
  for (const r of refs) {
    expanded.add(r)
    const base = r.replace(/\.[^.]+$/, '')
    for (const ext of ['.webp', '.jpg', '.jpeg', '.png', '.avif']) {
      expanded.add(base + ext)
    }
  }
  return expanded
}

const mb = (n) => (n / 1e6).toFixed(1)

async function main() {
  if (!existsSync(DIST)) {
    console.error('prune-dist: no dist/ — run the build first')
    process.exit(1)
  }

  const keep = await collectReferences()
  let removed = 0
  let removedBytes = 0
  let keptBytes = 0

  for (const dir of MEDIA_DIRS) {
    const full = path.join(DIST, dir)
    if (!existsSync(full)) continue
    for (const file of await walk(full)) {
      const rel = path.relative(DIST, file)
      const size = (await stat(file)).size
      if (keep.has(rel)) {
        keptBytes += size
      } else {
        await unlink(file)
        removed++
        removedBytes += size
      }
    }
  }

  // Tidy any directories the pruning emptied.
  for (const dir of MEDIA_DIRS) {
    const full = path.join(DIST, dir)
    if (!existsSync(full)) continue
    for (const d of (await walk(full)).length === 0 ? [full] : []) {
      await rm(d, { recursive: true, force: true })
    }
  }

  console.log(
    `prune-dist: removed ${removed} unreferenced files (${mb(removedBytes)} MB), ` +
    `kept ${mb(keptBytes)} MB of media`,
  )
}

main()
