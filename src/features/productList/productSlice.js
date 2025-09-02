import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchAllProducts, fetchProductsByFilters } from './productAPI'

const initialState = {
   products: [],
   status: 'idle'
}


export const fetchAllProductsAsync = createAsyncThunk(
   'products/fetchAllProducts',
   async () => {
      const response = await fetchAllProducts();
      return response.data
   }
)
export const fetchProductByFilterAsync = createAsyncThunk(
   'products/fetchProductByFilter',
   async (filter) => {
      const response = await fetchProductsByFilters(filter);
      return response.data
   }
)

export const productSlice = createSlice({
   name: 'product',
   initialState,
   reducers: {

   },
   extraReducers: (builder) => {
      builder.addCase(fetchAllProductsAsync.pending, (state) => {
         state.status = 'loading'
      })
         .addCase(fetchAllProductsAsync.fulfilled, (state, action) => {
            state.products = action.payload
         })
         .addCase(fetchProductByFilterAsync.pending, (state) => {
            state.status = 'loading'
         })
         .addCase(fetchProductByFilterAsync.fulfilled, (state, action) => {
            state.products = action.payload
         })
   }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = productSlice.actions
export const selectAllProducts = (state) => state.product.products;
export default productSlice.reducer