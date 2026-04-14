import { createSlice } from "@reduxjs/toolkit";

interface Todo {
    id: string;
    text: string;
}

interface TodoState {
    todos : Todo[];
}


const initialState : TodoState = {
    todos: [],
};


const todosSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo:(state , action : { payload: Todo}) =>{
            state.todos.push(action.payload);
        },
        removeTodo:(state , action : {payload : String}) => {
            state.todos = state.todos.filter((t) => t.id !== action.payload);
        },
    },
});

export const {addTodo, removeTodo} = todosSlice.actions;
export default todosSlice.reducer;