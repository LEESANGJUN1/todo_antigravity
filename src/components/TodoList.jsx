import TodoItem from './TodoItem'

function TodoList({ todos, onDelete, onToggle }) {
    if (todos.length === 0) {
        return <div className="todo-empty">할 일이 없습니다. 새로운 할 일을 추가해보세요!</div>
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle} />
            ))}
        </ul>
    )
}

export default TodoList
