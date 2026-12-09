// Helper functions to find categories and products in the catalog.
import { generatorRanges, liftCategories } from './catalog'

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
