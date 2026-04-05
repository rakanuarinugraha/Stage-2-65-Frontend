import { createContext, useContext, useState } from "react";

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

type TodoContextType = {
    todos: Todo[];
    addTodo: (text: string) => void;
    updateTodo: (id: number, text: string) => void;
    deleteTodo: (id: number) => void;
    toggleTodo: (id: number) => void;
};

const TodoContext = createContext<TodoContextType | null>(null);

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
    const [todos, setTodos] = useState<Todo[]>([]);

    const addTodo = (text: string) => {
        const newTodo: Todo = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTodos(prev => [newTodo, ...prev]);
    };

    const updateTodo = (id: number, text: string) => {
        setTodos(prev =>
            prev.map(todo => todo.id === id ? { ...todo, text } : todo)
        );
    };

    const deleteTodo = (id: number) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };

    const toggleTodo = (id: number) => {
        setTodos(prev =>
            prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
        );
    };

    return (
        <TodoContext.Provider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
            {children}
        </TodoContext.Provider>
    );
};

export const useTodo = () => {
    const context = useContext(TodoContext);
    if (!context) throw new Error("useTodo harus dipakai di dalam TodoProvider");
    return context;
};