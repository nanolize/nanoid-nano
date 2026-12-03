import { urlAlphabet } from './url-alphabet/index.js'

export { urlAlphabet }

// crypto.getRandomValues() refuses more than this many bytes per call.
const CHUNK = 65536
const POOL_LIMIT = CHUNK / 2

function fill(buffer) {
  for (let start = 0; start < buffer.length; start += CHUNK) {
    crypto.getRandomValues(buffer.subarray(start, start + CHUNK))
  }
  return buffer
}

function toSize(value) {
  value |= 0
  if (value < 0) throw new RangeError('Wrong ID size')
  return value
}

export function random(bytes) {
  return fill(Buffer.allocUnsafe(toSize(bytes)))
}

// Kept identical to the copy in index.browser.js: each entry must load with
// url-alphabet as its only import. `getRandom(n)` returns n random bytes,
// which are consumed from the end of the batch.
export function customRandom(alphabet, defaultSize, getRandom) {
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

export function customAlphabet(alphabet, defaultSize = 21) {
  // The pooled generator below keeps one byte per symbol, so it takes only
  // non-empty strings of at most 256 symbols with char codes below 256.
  if (
    typeof alphabet !== 'string' ||
    !alphabet ||
    alphabet.length > 256 ||
    /[\u{100}-\u{10FFFF}]/u.test(alphabet)
  ) {
    return customRandom(alphabet, defaultSize, random)
  }

  let count = alphabet.length
  let codes = Uint8Array.from(alphabet, symbol => symbol.charCodeAt(0))
  let mask = 1
  while (mask < count - 1) {
    mask = mask * 2 + 1
  }

  // IDs are cut from a string of ready symbols; each refill is 16 times
  // the previous one (up to POOL_LIMIT) and drops the unused tail.
  let pool = ''
  let used = 0
  let nextRefill = 0

  return (size = defaultSize) => {
    size = toSize(size)
    if (used + size > pool.length) {
      let length = Math.max(nextRefill, size)
      nextRefill = Math.min(length * 16, POOL_LIMIT)
      let symbols = Buffer.allocUnsafe(length)
      if (mask === count - 1) {
        // A power-of-two alphabet uses every byte; this in-place loop is the hot path of nanoid().
        fill(symbols)
        for (let i = 0; i < length; i++) {
          symbols[i] = codes[symbols[i] & mask]
        }
      } else {
        // Bytes with `byte & mask >= count` are skipped; 1.6 over-requests for them.
        let bytes = Buffer.allocUnsafe(
          Math.ceil((1.6 * (mask + 1) * length) / count)
        )
        let ready = 0
        while (ready < length) {
          fill(bytes)
          for (let i = 0; ready < length && i < bytes.length; i++) {
            let index = bytes[i] & mask
            if (index < count) symbols[ready++] = codes[index]
          }
        }
      }
      pool = symbols.toString('latin1')
      used = 0
    }
    let start = used
    used += size
    return pool.slice(start, used)
  }
}

export const nanoid = customAlphabet(urlAlphabet)
