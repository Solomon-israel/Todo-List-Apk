import { useEffect, useState } from "react";
import Main from "./components/Main";
import Header from "./components/Header";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const result = localStorage.getItem("todos");
    const todos = JSON.parse(result) || [];

    setTodos(todos);
  }, []);

  function handleAddTodos(e) {
    setText(e.target.value);
  }

  function handleTodos() {
    const task = {
      id: Date.now(),
      text: text,
      isCompleted: false,
    };
    setTodos((prev) => [...prev, task]);

    localStorage.setItem("todos", JSON.stringify([...todos, task]));
  }

  return (
    <div>
      <Header
        text={text}
        handleAddTodos={handleAddTodos}
        handleTodos={handleTodos}
      />
      <Main todos={todos} setTodos={setTodos} />
    </div>
  );
}
