import React from "react";
import { MdDelete } from "react-icons/md";

export default function Main({ todos, setTodos }) {
  function handleDelete(i) {
    const updatedTodos = todos.filter((todo) => todo.id !== i);
    setTodos(updatedTodos);

    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleCompleted(id) {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodos(updatedTodos);

    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  return (
    <div className="p-4">
      <span className="block mb-4 text-zinc-500">TO DO</span>
      <div className="flex flex-col gap-4">
        {todos.map((todo) => (
          <div
            className="flex justify-between items-center shadow p-4 "
            key={todo.id}
          >
            <div className="flex gap-2 items-center">
              {/* <div className="w-4 h-4 border rounded-full"></div> */}
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => handleCompleted(todo.id)}
              />
              <span
                className={todo.isCompleted ? "line-through text-gray-500" : ""}
              >
                {todo.text}
              </span>
            </div>
            <MdDelete onClick={() => handleDelete(todo.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
