import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type TodoItemProps = {
    id: number;
    text: string;
    completed: boolean;
};

export default function TodoItem({ id, text, completed }: TodoItemProps) {
    const { updateTodo, deleteTodo, toggleTodo } = useTodo();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(text);

    const handleUpdate = () => {
        if (!editText.trim()) return;
        updateTodo(id, editText);
        setIsEditing(false);
    };

    return (
        <div className="flex items-center gap-2 p-3 border rounded-lg mb-2">
            <input
                type="checkbox"
                checked={completed}
                onChange={() => toggleTodo(id)}
                className="w-4 h-4 cursor-pointer"
            />

            {isEditing ? (
                <>
                    <Input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1"
                    />
                    <Button size="sm" onClick={handleUpdate}>Simpan</Button>
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>Batal</Button>
                </>
            ) : (
                <>
                    <span className={`flex-1 ${completed ? "line-through text-muted-foreground" : ""}`}>
                        {text}
                    </span>
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>Edit</Button>
                    <Button size="sm" variant="destructive" onClick={() => deleteTodo(id)}>Hapus</Button>
                </>
            )}
        </div>
    );
}