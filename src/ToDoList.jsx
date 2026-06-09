import { useState, useEffect } from "react";

export default function ToDoList() {
    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos
            ? JSON.parse(savedTodos)
            : [{ text: "Sample Task", done: false }];
    });

    const [newTodo, setNewTodo] = useState("");

    const addNewTask = () => {
        if (newTodo.trim() === "") return;

        setTodos((prevTodos) => [
            ...prevTodos,
            { text: newTodo, done: false }
        ]);

        setNewTodo("");
    };

    const updateToDoValue = (event) => {
        setNewTodo(event.target.value);
    };

    const deleteToDo = (indexToDelete) => {
        setTodos((prevTodos) =>
            prevTodos.filter((todo, index) => index !== indexToDelete)
        );
    };

    const taskDone = (indexToUpdate) => {
        setTodos(
            todos.map((todo, index) =>
                index === indexToUpdate
                    ? { ...todo, done: true }
                    : todo
            )
        );
    };

    let upperCaseAll = () => {
        let newArr = todos.map((todo) => ({
            ...todo,
            text: todo.text.toUpperCase(),
        }));

        setTodos(newArr);
    };

    let LowerCaseAll = () => {
        let newArr = todos.map((todo) => ({
            ...todo,
            text: todo.text.toLowerCase(),
        }));

        setTodos(newArr);
    };

    const upperCaseOne = (indexToUpdate) => {
        setTodos(
            todos.map((todo, index) =>
                index === indexToUpdate
                    ? { ...todo, text: todo.text.toUpperCase() }
                    : todo
            )
        );
    };

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    return (
        <div>
            <br />
            <h2>To-Do List App</h2>
            <br />

            <input
                type="text"
                placeholder="Add a task"
                value={newTodo}
                onChange={updateToDoValue}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        addNewTask();
                    }
                }}
            />

            <button onClick={addNewTask}>Add Task</button>

            <br />
            <br />
            <hr />

            <h4>Tasks to Do</h4>

            <ul
                style={{
                    display: "inline-block",
                    textAlign: "left",
                    listStylePosition: "inside",
                }}
            >
                {todos.map((todo, index) => (
                    <li key={index}>
                        <span
                            style={{
                                textDecoration: todo.done
                                    ? "line-through"
                                    : "none",
                            }}
                        >
                            {todo.text}
                        </span>

                        <button
                            onClick={() => taskDone(index)}
                            style={{ marginLeft: "10px" }}
                        >
                            Task Done
                        </button>

                        <button
                            onClick={() => deleteToDo(index)}
                            style={{
                                marginLeft: "10px",
                                backgroundColor: "red",
                                color: "white",
                                border: "none",
                                padding: "4px 8px",
                                cursor: "pointer",
                            }}
                        >
                            Delete
                        </button>

                        &nbsp;

                        <button onClick={() => upperCaseOne(index)}>
                            Uppercase
                        </button>
                    </li>
                ))}
            </ul>

            <br />
            <br />

            <button onClick={upperCaseAll}>UpperCaseAll</button>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <button onClick={LowerCaseAll}>LowerCaseAll</button>
        </div>
    );
}