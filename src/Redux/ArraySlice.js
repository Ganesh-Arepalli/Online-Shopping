import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users:[
        {id:1, name:"Teja", email:'teja22@gmail.com', city:'Hyderabad', state:'Telangana'},
        {id:2, name:"Vasu", email:'vasu444@gmail.com', city:'Bangalore', state:'Karnataka'},
        {id:3, name:"Ganesh", email:'ganesh414@gmail.com', city:'Chennai', state:'Tamilnadu'},
        {id:4, name:"Satish", email:'satish420@gmail.com', city:'Bhimavaram', state:'AndhraPradesh'},
        {id:5, name:"Naidu", email:'naidu404@gmail.com', city:'Pune', state:'Maharastra'}
    ]
}

const ArraySlice = createSlice({
    name:'array',
    initialState,
    reducers:{

    }
})

export default ArraySlice.reducer;