/* @ts-self-types="./index.d.ts" */
import { urlAlphabet } from './url-alphabet/index.js'

export { urlAlphabet }

export let random = bytes => crypto.getRandomValues(new Uint8Array(bytes))

// Kept identical to the copy in index.js: this entry must load with
// url-alphabet as its only import and without Node's Buffer.
export let customRandom = (alphabet, defaultSize, getRandom) => {
  // Bytes from `limit` up are skipped: mapping them with `%` would favour the first symbols.
  let limit = 256 - (256 % alphabet.length)

  if (limit === 256) {
    let mask = alphabet.length - 1

    return (size = defaultSize) => {
      if (!size) return ''
      let id = ''
      for (;;) {
        let bytes = getRandom(size)
        let i = (size |= 0)
        // The index is declared outside the loop head so that V8 reports no unreachable block after the loop.
        while (i--) {
          id += alphabet[bytes[i] & mask]
          if (id.length >= size) return id
        }
      }
    }
  }

  return (size = defaultSize) => {
    if (!size) return ''
    let id = ''
    // 1.6 over-requests so that one batch usually survives the skipped bytes.
    let batch = Math.ceil((1.6 * 256 * size) / limit)
    for (;;) {
      let bytes = getRandom(batch)
      let i = batch
      while (i--) {
        if (bytes[i] < limit) {
          id += alphabet[bytes[i] % alphabet.length]
          if (id.length >= size) return id
        }
      }
    }
  }
}

export let customAlphabet = (alphabet, size = 21) =>
  customRandom(alphabet, size | 0, random)

export let nanoid = (size = 21) => {
  // `var`: bundlers fold both declarations into the loop head (package.json size-limit).
  // oxlint-disable-next-line no-var, prefer-let/prefer-let
  var id = ''
  // oxlint-disable-next-line no-var, prefer-let/prefer-let
  var bytes = crypto.getRandomValues(new Uint8Array((size |= 0)))
  while (size--) {
    id += urlAlphabet[bytes[size] & 63]
  }
  return id
}
