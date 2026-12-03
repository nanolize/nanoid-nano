export const urlAlphabet: string

/** `size` defaults to 21; `Type` narrows the result to a branded string. */
export function nanoid<Type extends string>(size?: number): Type

/** An alphabet of more than 256 symbols is not secure. */
export function customAlphabet<Type extends string>(
  alphabet: string,
  defaultSize?: number
): (size?: number) => Type

/** As `customAlphabet`, with `random(bytes)` as the source of random bytes. */
export function customRandom<Type extends string>(
  alphabet: string,
  defaultSize: number,
  random: (bytes: number) => Uint8Array
): (size?: number) => Type

export function random(bytes: number): Uint8Array
