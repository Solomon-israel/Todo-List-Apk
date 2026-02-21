import { useState } from "react";
import Header from "../public/components/Header";
import Main from "../public/components/Main";

export default function App() {
  const [texts, setText] = useState("");
  const [todos, setTodos] = useState([]);

  function handleAddTodos(e) {
    setText(e.target.value);
  }

  function handleTodos() {
    setTodos((prev) => [...prev, texts]);
    console.log(todos);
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
