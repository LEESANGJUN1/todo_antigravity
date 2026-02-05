function TodoItem({ todo, onDelete, onToggle }) {
    return (
        <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span
                className="todo-text"
                onClick={() => onToggle(todo.id)}
            >
                {todo.text}
            </span>
            <button
                onClick={() => onDelete(todo.id)}
                className="todo-delete-btn"
                aria-label="Delete todo"
            >
                삭제
            </button>
        </li>
    )
}

export default TodoItem
