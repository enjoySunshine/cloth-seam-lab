const PolyBool = require('../index.js')

function sheet(a, b) {
  const left = { regions: [a], inverted: false }
  const right = { regions: [b], inverted: false }
  const hit = PolyBool.intersect(left, right)
  const known = String(hit.regions.length)
  if (typeof PolyBool.seamLength !== 'function') return known + ' seam missing'
  return known + ' ' + PolyBool.seamLength(left, right)
}

const flat = sheet([[0, 0], [8, 0], [8, 5], [0, 5]], [[3, 5], [12, 5], [12, 9], [3, 9]])
const diag = sheet([[0, 0], [8, 6], [8, 10], [0, 4]], [[2, 1.5], [6, 4.5], [9, 2], [5, -1]])
const inset = sheet([[0, 0], [12, 9], [12, 14], [0, 5]], [[4, 3], [8, 6], [10, 10], [6, 7]])
const stack = sheet([[0, 0], [6, 0], [6, 6], [0, 6]], [[2, 2], [8, 2], [8, 8], [2, 8]])
const side = sheet([[0, 0], [10, 0], [10, 6], [0, 6]], [[10, 2], [18, 2], [18, 5], [10, 5]])
console.log('flat', flat)
console.log('diag', diag)
console.log('inset', inset)
console.log('stack', stack)
console.log('side', side)
if ([flat, diag, inset, stack, side].some((line) => line.includes('seam missing'))) console.log('seam missing')
