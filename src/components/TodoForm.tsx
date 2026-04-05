import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TodoForm() {
    const [text, setText] = useState("");
    const { addTodo } = useTodo();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text);
        setText("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
            <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Tambah to-do baru..."
            />
            <Button type="submit">Tambah</Button>
        </form>
    );
}