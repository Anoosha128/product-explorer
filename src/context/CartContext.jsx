
import { createContext, useContext, useEffect, useReducer } from 'react'

const CartContext = createContext()

// Cart reducer handles all cart actions
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(item => item.id === action.product.id)

      if (existing) {
        return state.map(item =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...state, { ...action.product, quantity: 1 }]
    }

    case 'REMOVE':
      return state.filter(item => item.id !== action.id)

    case 'UPDATE':
      return state.map(item =>
        item.id === action.id
          ? { ...item, quantity: Math.max(1, action.quantity) }
          : item
      )

    default:
      return state
  }
}

// Load cart data from localStorage
function getInitialCart() {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]')
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], getInitialCart)

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = product => dispatch({ type: 'ADD', product })
  const removeFromCart = id => dispatch({ type: 'REMOVE', id })
  const updateQuantity = (id, quantity) =>
    dispatch({ type: 'UPDATE', id, quantity })

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, totalItems }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
