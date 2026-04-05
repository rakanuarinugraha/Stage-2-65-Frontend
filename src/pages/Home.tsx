import { useTodo } from "../contexts/TodoContext";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";

export default function Home() {
    const { todos } = useTodo();

    return (
        <div className="max-w-xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">📝 To-Do App</h1>
            <TodoForm />
            {todos.length === 0 && (
                <p className="text-muted-foreground text-center">Belum ada to-do, tambahkan sekarang!</p>
            )}
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    id={todo.id}
                    text={todo.text}
                    completed={todo.completed}
                />
            ))}
        </div>
    );
}