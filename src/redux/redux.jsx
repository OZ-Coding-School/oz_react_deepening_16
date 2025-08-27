import { configureStore, createSlice } from '@reduxjs/toolkit';

export const todosSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers: {
        addTodos(state, action) {
            return [...state, action.payload];
        },
        handleToggle(state, action) {
            return state.map((todo) => (todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo));
        },
        deleteTodos(state, action) {
            return state.filter((todo) => todo.id !== action.payload);
        },
        editTodos(state, action) {
            return state.map((todo) =>
                todo.id === action.payload.id ? { ...todo, text: action.payload.newText } : todo,
            );
        },
    },
});

export const filterSlice = createSlice({
    name: 'filter',
    initialState: 'all',
    reducers: {
        changeFilter(state, action) {
            return action.payload;
        },
    },
});
export const store = configureStore({
    reducer: {
        todo: todosSlice.reducer,
        filter: filterSlice.reducer,
    },
});
