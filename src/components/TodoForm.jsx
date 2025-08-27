import { memo, useCallback, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { todosSlice } from '../redux/redux';

const TodoForm = memo(() => {
    const dispatch = useDispatch();
    const generateId = () => Math.floor(Math.random() * 10000);

    const ref = useRef(null);

    const handleAdd = useCallback(
        (text) => {
            const newTodo = {
                id: generateId(),
                text,
                completed: false,
                createdAt: Number(new Date()),
            };

            dispatch(todosSlice.actions.addTodos(newTodo));
        },
        [dispatch],
    );

    const handleSubmit = useCallback(
        (e) => {
            e.preventDefault();

            const inputValue = ref.current?.value.trim() || '';
            ref.current.value = '';
            handleAdd(inputValue);
        },
        [handleAdd],
    );
    return (
        <form onSubmit={handleSubmit} className="flex mb-5">
            <input
                ref={ref}
                type="text"
                placeholder="새로운 할 일을 입력하세요"
                className="flex-1 p-2.5 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                type="submit"
                className="px-4 py-2.5 bg-blue-500 text-white border-none rounded-r-md cursor-pointer hover:bg-blue-600"
            >
                추가
            </button>
        </form>
    );
});

export default TodoForm;
