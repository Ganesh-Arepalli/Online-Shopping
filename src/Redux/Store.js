import { configureStore } from '@reduxjs/toolkit'
import counterSlice from './counterSlice'
import postSlice from './postSlice'
import ArraySlice from './ArraySlice'
import productsSlice from './productsSlice'
import productsOneSlice from './productsOneSlice'
import cartSlice from './cartSlice'

export const Store = configureStore({
  reducer: {
    counter: counterSlice,
    article: postSlice,
    array: ArraySlice,
    items:productsSlice,
    materials: productsOneSlice,
    cart:cartSlice,
  }
})