import { memo, useCallback, useMemo } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoFilter from './TodoFilter';
import TodoStats from './TodoStats';
import { useDispatch, useSelector } from 'react-redux';
import { filterSlice } from '../redux/redux';

const Todo = memo(() => {
    const todos = useSelector((state) => state.todo);
    const filter = useSelector((state) => state.filter);
    const dispatch = useDispatch();

    const handleFilterChange = useCallback(
        (newFilter) => {
            dispatch(filterSlice.actions.changeFilter(newFilter));
        },
        [dispatch],
    );

    const getFilteredTodos = useCallback(() => {
        switch (filter) {
            case 'active':
                return todos.filter((todo) => !todo.completed);
            case 'completed':
                return todos.filter((todo) => todo.completed);
            default:
                return todos;
        }
    }, [filter, todos]);

    const filteredTodos = useMemo(() => getFilteredTodos(), [getFilteredTodos]);

    return (
        <div className="max-w-xl mx-auto p-5">
            <h1 className="text-2xl font-bold text-center mb-5">할 일 관리 앱</h1>
            <TodoForm />
            <TodoFilter onFilterChange={handleFilterChange} />
            <TodoList todos={filteredTodos} />
            <TodoStats />
        </div>
    );
});

export default Todo;
