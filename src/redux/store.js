import { configureStore } from "@reduxjs/toolkit";
import booksReducer from './books/booksSlice'
import categoriesReducer from './categories/categoriesSlice';
import Categories from "../Components/Categories";
const store = configureStore({
    reducer:{
        books: booksReducer,
        Categories: categoriesReducer,
    },
});
export default store;