import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
const initialState ={
    cartItems:localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) :[]
}
const cartSlice = createSlice({
    name:'CartItems',
    initialState,
    reducers:{
        addToCart: (state, action) =>{
            const itemExists = state.cartItems.findIndex((item) => item.id === action.payload.id)
            if(itemExists > -1){
                state.cartItems[itemExists].quantity++;
            }
            else{
                const newItems = {...action.payload, quantity:1}
                state.cartItems.push(newItems)
            }
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            toast.success('Item is added to Cart', {
                position: "bottom-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                });
        },
        removeItems: (state, action) =>{
            const remainingCartItems = state.cartItems.filter((item) => item.id != action.payload.id)
            state.cartItems = remainingCartItems
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            toast.error('Item is Deleted from Cart', {
                position: "bottom-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                });
        },
        decreamentItems: (state,action) => {
            const itemExists = state.cartItems.findIndex((item) => item.id === action.payload.id)
            if(state.cartItems[itemExists].quantity > 1){
                state.cartItems[itemExists].quantity--
                toast.info('Item is Decremented from Cart', {
                    position: "bottom-right",
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    });
            }
            else{
                const remainingCartItems = state.cartItems.filter((item) => item.id != action.payload.id)
                state.cartItems = remainingCartItems
                toast.error('Item is Deleted from Cart', {
                    position: "bottom-right",
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    });
            }
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
        },
        increamentItems: (state,action) => {
            const itemExists = state.cartItems.findIndex((item) => item.id === action.payload.id)
            if(state.cartItems[itemExists].quantity >= 1){
                state.cartItems[itemExists].quantity++
            }
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            toast.success('Item is Incremented to Cart', {
                position: "bottom-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                });
        },
        deleteAll:(state, action) => {
            state.cartItems=[];
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            toast.error('All Items are Deleted from Cart', {
                position: "bottom-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                });
        }
    }
})

export const {addToCart, removeItems, decreamentItems, increamentItems, deleteAll} = cartSlice.actions
export default cartSlice.reducer;