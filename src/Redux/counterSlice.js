import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    counter : 0,
    counter1:0,
    counter2:0
}
const counterSlice = createSlice({
    name:'Counter',
    initialState,
    reducers:{
        incrementCounter: ((state, action) => {
            return{
                ...state,
                counter: state.counter+1
            }
        }),
        decrementCounter: ((state, action) => {
            return{
                ...state,
                counter:state.counter-1
            }
        }),
        resetCounter: ((state, action) => {
            return{
                ...state,
                counter:0
            }
        }),
        incrementCounter1: ((state, action) => {
            return{
                ...state,
                counter1: state.counter1+action.payload
            }
        }),
        decrementCounter1: ((state, action) => {
            return{
                ...state,
                counter1:state.counter1-action.payload
            }
        }),
        resetCounter1: ((state, action) => {
            return{
                ...state,
                counter1:action.payload
            }
        }),
        incrementCounter2: ((state, action) => {
            return{
                ...state,
                counter2: state.counter2+action.payload
            }
        }),
        decrementCounter2: ((state, action) => {
            return{
                ...state,
                counter2:state.counter2-action.payload
            }
        }),
        resetCounter2: ((state, action) => {
            return{
                ...state,
                counter2:action.payload
            }
        })
    }
})

export const{incrementCounter, decrementCounter, resetCounter, incrementCounter1, decrementCounter1, resetCounter1, incrementCounter2, decrementCounter2, resetCounter2} = counterSlice.actions
export default counterSlice.reducer;