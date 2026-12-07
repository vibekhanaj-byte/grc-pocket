/** Tiny open/close bus for the command palette (any search button calls openPalette). */
let fn: (open: boolean) => void = () => {}
export const bindPalette = (f: (open: boolean) => void) => { fn = f }
export const openPalette = () => fn(true)
export const closePalette = () => fn(false)
