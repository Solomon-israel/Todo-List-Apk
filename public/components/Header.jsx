import { FaCirclePlus } from "react-icons/fa6";
import { IoMdMenu } from "react-icons/io";

export default function Header({ text: texts, handleAddTodos, handleTodos }) {
  return (
    <header>
      <div className="flex justify-between  p-4">
        <IoMdMenu size={20} />
        <h2>CHORES</h2>
      </div>
      {/* {text} */}
      <div className="p-4">
        <div className="border flex items-center p-2 justify-between rounded-4xl gap-2 bg-blue-100">
          <input
            type="text"
            placeholder="Add Item"
            className="w-full outline-none px-2"
            value={texts}
            onChange={handleAddTodos}
          />
          <button onClick={handleTodos}>
            <FaCirclePlus size={25} className="text-blue-900" />
          </button>
        </div>
      </div>
    </header>
  );
}
