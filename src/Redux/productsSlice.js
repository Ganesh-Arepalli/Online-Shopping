import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products:[]
}

const productsSlice = createSlice({
    name:'Products',
    initialState,
    reducers:{
        addProduct: (state, action) =>{
            state.products.unshift(action.payload)
        },
        deleteProduct: (state, action) =>{
            const remainingProducts = state.products.filter((item) => item.id != action.payload);
            state.products = remainingProducts;
        }
    }
})

export const {addProduct, deleteProduct} = productsSlice.actions
export default productsSlice.reducer;