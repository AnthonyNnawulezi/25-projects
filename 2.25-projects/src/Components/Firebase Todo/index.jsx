import { useState } from "react";
import firebaseDB from "./firebase-config";
import "./todo.css";

function FirebaseTodoApp() {
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);

  function handleAddTodo(e) {
    e.preventDefault();
    setTodos((prevTodos) => [...prevTodos], todoInput);
    console.log(todoInput);
  }

  return (
    <main className="firebase-todo-container">
      <h1>Firebase Todo Application</h1>
      <form
        onSubmit={handleAddTodo}
        value={todoInput}
        className="todo-input-container"
      >
        <input
          type="text"
          className="todo-input"
          onChange={(e) => setTodoInput(e.target.value)}
        />
        <button type="submit">Add Todo</button>
      </form>
      <div className="todos-lists-wrapper"></div>
    </main>
  );
}

export default FirebaseTodoApp;
