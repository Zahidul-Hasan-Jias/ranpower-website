// Helper functions to find categories and products in the catalog.
import { generatorRanges, liftCategories } from './catalog'
import { photoOverrides } from './photoOverrides'

const nodes = {} // category / range / sub-category id -> { kind, node, parent, root }
const products = {} // product id -> { item, parent, root }

function addItems(items, parent, root) {
  items.forEach((item) => {
    products[item.id] = { item, parent, root }
  })
}

generatorRanges.forEach((r) => {
  nodes[r.id] = { kind: 'range', node: r, parent: null, root: r }
  addItems(r.items, r, r)
})

liftCategories.forEach((c) => {
  nodes[c.id] = { kind: 'lift', node: c, parent: null, root: c }
  addItems(c.items || [], c, c)
  ;(c.subs || []).forEach((s) => {
    nodes[s.id] = { kind: 'sub', node: s, parent: c, root: c }
    addItems(s.items, s, c)
  })
})

export const getNode = (id) => nodes[id]
export const getProduct = (id) => products[id]

export const countItems = (node) =>
  (node.items ? node.items.length : 0) +
  (node.subs || []).reduce((n, s) => n + s.items.length, 0)

// Which option on the quote form matches a product group
export const quoteOptionFor = (root) => root.quote || 'Elevator parts'

// The photo to show for a product: your own photo if you added one,
// otherwise the photo from the company's old website.
export const photoFor = (item) => photoOverrides[item.id] || item.image

// A short label that makes each product card different at a glance,
// for example "500 kVA" or the model code "MG-HL-43".
export function badgeFor(item) {
  if (item.kva) return `${item.kva.toLocaleString('en-US')} kVA`
  const last = item.name.replace(/\s*\(\d+\)$/, '').split(' ').pop()
  return /\d/.test(last) ? last : ''
}

/* ---------- product search ---------- */

export const allProducts = Object.values(products)

const norm = (s) => String(s).toLowerCase()

const searchIndex = allProducts.map((entry) => {
  const { item, parent, root } = entry
  const text = norm(
    [
      item.name,
      root.title,
      parent && parent !== root ? parent.title : '',
      parent && parent.brand ? parent.brand : '',
      root.brand || '',
      item.engine || '',
      item.type || '',
      item.kva ? `${item.kva} kva ${item.kva}kva` : '',
    ].join(' '),
  )
  return { entry, text, name: norm(item.name) }
})

// Returns the products that contain ALL the words typed.
// Best matches come first: an exact kVA rating, then a name that
// contains the whole phrase, then names where a word starts a match.
export function searchProducts(query) {
  const q = norm(query).trim()
  const words = q.split(/[\s,]+/).filter(Boolean)
  if (words.length === 0) return []
  const numbers = words.map((w) => parseInt(w, 10)).filter((n) => !Number.isNaN(n))
  const score = (x) => {
    let sc = 0
    if (x.entry.item.kva && numbers.includes(x.entry.item.kva)) sc += 4
    if (x.name.includes(q)) sc += 2
    if (words.some((w) => x.name.split(/[\s-]+/).some((part) => part.startsWith(w)))) sc += 1
    return sc
  }
  return searchIndex
    .filter((x) => words.every((w) => x.text.includes(w)))
    .map((x) => ({ x, sc: score(x) }))
    .sort((a, b) => b.sc - a.sc)
    .map((r) => r.x.entry)
}
