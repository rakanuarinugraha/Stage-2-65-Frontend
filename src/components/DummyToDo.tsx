import { useState } from "react";

type DummyToDoProps = {
    items: string[];
}

const DummyToDo = ({ items }: DummyToDoProps) => {
    const [completed, setCompleted] = useState<boolean[]>(
        items.map(() => false)
    );

    const toggleCompleted = (index: number) => {
        setCompleted(prev =>
            prev.map((item, i) => (i === index ? !item : item))
        );
    };

    const DummyList = items.map((dummy, index) => (
        <li key={index} onClick={() => toggleCompleted(index)} style={{ cursor: "pointer" }}>
            <h4 style={{ textDecoration: completed[index] ? "line-through" : "none" }}>
                {dummy}
            </h4>
        </li>
    ));

    return <div className="dummyToDoCard">{DummyList}</div>;
}

export default DummyToDo;