import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    posts:[{id:1, title:"ReactJS Online Training", description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},
    {id:2, title:"AngularJS Online Training", description:"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."}
    ]
}
const postSlice = createSlice({
    name:'Posts',
    initialState,
    reducers:{
        deletePost: (state, action) =>{
            const remainingPosts = state.posts.filter((item) => item.id != action.payload);
            state.posts = remainingPosts;
        },
        addPost: (state, action) =>{
            state.posts.push(action.payload)
        },
        deleteAll: (state, action) =>{
            state.posts = []
        }
    }
})

export const { deletePost, addPost, deleteAll } = postSlice.actions
export default postSlice.reducer