import { createSlice, createSelector } from '@reduxjs/toolkit'

const initialState = {
  items: {} // id: {id, name, price, img, qty}
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const p = action.payload
      if (!state.items[p.id]) {
        state.items[p.id] = { ...p, qty: 1 }
      }
    },
    incItem: (state, action) => {
      const id = action.payload
      if (state.items[id]) state.items[id].qty += 1
    },
    decItem: (state, action) => {
      const id = action.payload
      if (state.items[id] && state.items[id].qty > 1) state.items[id].qty -= 1
    },
    removeItem: (state, action) => {
      delete state.items[action.payload]
    },
    clear: (state) => {
      state.items = {}
    }
  }
})

export const { addItem, incItem, decItem, removeItem, clear } = cartSlice.actions
export default cartSlice.reducer

export const selectTotals = createSelector(
  (state) => state.cart.items,
  (items) => {
    const list = Object.values(items)
    const totalItems = list.reduce((s, it) => s + it.qty, 0)
    const totalCost = list.reduce((s, it) => s + it.qty * it.price, 0)
    return { totalItems, totalCost }
  }
)
