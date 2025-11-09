import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios';

const initialState = {
    products:[],
    errormsg:'',
    status:'idle'
}

export const fetchProducts = createAsyncThunk('products', async(id=null, thunkAPI) => {
    let url = 'https://fakestoreapi.com/products';
    try{
        const response = await axios.get(url);
        return response.data
    }catch(error){
        return thunkAPI.rejectWithValue(error.message)
    }

})

const productOneSlice = createSlice({
    name:'productsOne',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state, action) => {
            state.status = 'loading';
        }).addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = "success";
            state.products = action.payload;
        }).addCase(fetchProducts.rejected, (state, action) => {
            state.status = "error";
            state.errormsg = action.payload;
        })
    }
})

export default productOneSlice.reducer