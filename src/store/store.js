import { configureStore } from '@reduxjs/toolkit'
import cart from './cartSlice.js'

const store = configureStore({
  reducer: { cart }
})

export default store
