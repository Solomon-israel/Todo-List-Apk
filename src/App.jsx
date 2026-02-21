import { useEffect, useState } from "react";
import Header from "../public/components/Header";
import Main from "../public/components/Main";

export default function App() {
  const [texts, setText] = useState("");
  const [todos, setTodos] = useState([]);

  // running when page reloads
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(saved);
  }, []);

  function handleAddTodos(e) {
    setText(e.target.value);
  }

  function handleTodos() {
    setTodos((prev) => [...prev, texts]);
    // save to localstorage
    localStorage.setItem("todos", JSON.stringify([...todos, texts]));
  }

  return (
    <div>
      <Header
        text={texts}
        todos={todos}
        handleAddTodos={handleAddTodos}
        handleTodos={handleTodos}
      />
      <Main text={texts} todos={todos} />
    </div>
  );
}
