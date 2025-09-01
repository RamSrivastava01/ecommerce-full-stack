import { createSlice } from '@reduxjs/toolkit'

const initialState = {
   value: 0,
}

export const cartSlice = createSlice({
   name: 'cart',
   initialState,
   reducers: {
      increment: (state) => {
         state.value += 1
      }
   },
   extraReducers: (builder) => {
      builder.addCase()
   }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = cartSlice.actions

export default cartSlice.reducer