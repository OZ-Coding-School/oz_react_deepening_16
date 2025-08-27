import { memo, useCallback, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { todosSlice } from '../redux/redux';

const TodoItem = memo(({ todo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const dispatch = useDispatch();
    const ref = useRef(null);
    const getInputValue = () => {
        setEditText(ref.current.value);
    };

    const handleToggle = useCallback(
        (id) => {
            dispatch(todosSlice.actions.handleToggle(id));
        },
        [dispatch],
    );

    const handleDelete = useCallback(
        (id) => {
            dispatch(todosSlice.actions.deleteTodos(id));
        },
        [dispatch],
    );

    const onEdit = useCallback(
        (id, newText) => {
            dispatch(todosSlice.actions.editTodos({ id, newText }));
        },
        [dispatch],
    );

    const handleEdit = useCallback(() => {
        getInputValue();
        onEdit(todo.id, editText);
        setIsEditing(false);
    }, [editText, onEdit, todo.id]);

    return (
        <div className={`flex items-center p-2.5 border-b border-gray-200 ${todo.completed ? 'bg-gray-50' : ''}`}>
            <input type="checkbox" checked={todo.completed} onChange={() => handleToggle(todo.id)} className="mr-2" />

            {isEditing ? (
                <div className="flex flex-1">
                    <input
                        ref={ref}
                        type="text"
                        value={editText}
                        onChange={(e) => getInputValue(e.target.value)}
                        className="flex-1 mr-2 p-1.5 border border-gray-300 rounded"
                    />
                    <button onClick={handleEdit} className="px-2 py-1 bg-blue-500 text-white rounded mr-1">
                        저장
                    </button>
                    <button onClick={() => setIsEditing(false)} className="px-2 py-1 bg-gray-300 rounded">
                        취소
                    </button>
                </div>
            ) : (
                <>
                    <span className={`flex-1 ml-2.5 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                        {todo.text}
                    </span>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="px-2 py-1 bg-yellow-500 text-white rounded mr-1"
                    >
                        수정
                    </button>
                    <button onClick={() => handleDelete(todo.id)} className="px-2 py-1 bg-red-500 text-white rounded">
                        삭제
                    </button>
                </>
            )}
        </div>
    );
});

export default TodoItem;
