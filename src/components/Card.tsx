import Button from './Button'
import DummyToDo from './DummyToDo'

const Dummies = ["Learn React", "Learn TypeScript", "Learn JavaScript"]

const TodoCard = () => {
    return (
        <>
            <div className="card">
                <div className="cardTitle">
                    <h2>To Do List</h2>
                    <hr/>
                    <p>Please add your daily tasks here</p>
                </div>
                <div className="cardBody">
                    <Button text={"+ Task"}/>
                    <DummyToDo items={Dummies}/>
                </div>
            </div>
        </>
    );
}

export default TodoCard;