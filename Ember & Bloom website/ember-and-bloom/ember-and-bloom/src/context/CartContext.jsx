import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'
import { useUI } from './UIContext.jsx'

const CartContext = createContext(null)
const MAX = 20

function reducer(items, action) {
  switch (action.type) {
    case 'add': {
      const found = items.find((i) => i.id === action.item.id)
      if (found) return items.map((i) => (i === found ? { ...i, qty: Math.min(MAX, i.qty + 1) } : i))
      return [...items, { ...action.item, qty: 1 }]
    }
    case 'setQty':
      return action.qty < 1
        ? items.filter((i) => i.id !== action.id)
        : items.map((i) => (i.id === action.id ? { ...i, qty: Math.min(MAX, action.qty) } : i))
    case 'remove':
      return items.filter((i) => i.id !== action.id)
    case 'restore':
      return items.some((i) => i.id === action.item.id) ? items : [...items, action.item]
    case 'clear':
      return []
    default:
      return items
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [])
  const { toast, open } = useUI()

  /** kind: 'pickup' for cafe items, 'ship' for bags of beans. */
  const add = useCallback(
    ({ id, name, price, image }, kind = 'pickup') => {
      dispatch({ type: 'add', item: { id, name, price, image, kind } })
      toast(`${name} added to cart`, { label: 'View cart', onClick: () => open('cart') })
    },
    [toast, open],
  )
  const remove = useCallback(
    (item) => {
      dispatch({ type: 'remove', id: item.id })
      toast(`${item.name} removed`, { label: 'Undo', onClick: () => dispatch({ type: 'restore', item }) })
    },
    [toast],
  )

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
      add,
      remove,
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items, add, remove],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
