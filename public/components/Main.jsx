import React from "react";
import { MdDelete } from "react-icons/md";

export default function Main({ texts, todos }) {
  return (
    <div className="p-4">
      <span className="block mb-4 text-zinc-500">TO DO</span>
      <div className="flex flex-col gap-4">
        {todos.map((todo, i) => (
          <div
            className="flex justify-between items-center shadow p-4 "
            key={i}
          >
            <div className="flex gap-2 items-center">
              <div className="w-4 h-4 border rounded-full"></div>
              <span>{todo}</span>
            </div>
            <MdDelete />
          </div>
        ))}
      </div>
    </div>
  );
}
