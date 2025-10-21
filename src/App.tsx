import { useState } from "react";
import "./App.css";
import InputField from "./components/InputField";
import TodoList from "./components/TodoList";
import type { Todo } from "./model";

const App: React.FC = () => {
  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [completedTodos, setCompletedTodos] = useState<Todo[]>([]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();

    if (todo) {
      setTodos([...todos, { id: Date.now().toString(), todo, isDone: false }]);
      setTodo("");
    }
  };

  return (
    <div className="h-screen bg-[#2f74c0]">
      <div className="h-max w-screen flex flex-col items-center bg-[#2f74c0]">
        <span className="uppercase text-[35px] md:text-[40px] my-[15px] md:my-[30px] mx-[0] text-white z-1 text-center">
          Taskify
        </span>

        <InputField todo={todo} setTodo={setTodo} handleAdd={handleAdd} />

        <TodoList
          todos={todos}
          setTodos={setTodos}
          completedTodos={completedTodos}
          setCompletedTodos={setCompletedTodos}
        />
      </div>
    </div>
  );
};

export default App;
