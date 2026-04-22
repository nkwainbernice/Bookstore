import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
const initialState = {
    books:[],
}
const bookSlice = createSlice({
    name:'books',
    initialState,
    reducers:{
        addBook:(state,action) => {
            state.books.push({id:uuidv4(),title:action.payload});

        },
        removeBook:(state,action) => {
            state.task = state.bookList.filter((book) => book.id !==action.payload);

        },
    },
});
 export default bookSlice.reducer;
 export const {addBook,removeBook} = bookSlice.actions;