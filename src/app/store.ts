import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../modules/todo/TodoSlice"

export const store = configureStore({
    reducer: {
        todo: todoReducer,
    },
});