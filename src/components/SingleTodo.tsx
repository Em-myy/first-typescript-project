import { MdDone } from "react-icons/md";
import type { Todo } from "../model";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";
import type { useDraggable } from "@dnd-kit/core";

type UseDraggableReturn = ReturnType<typeof useDraggable>;

type SyntheticListenerMap = UseDraggableReturn["listeners"];
type DraggableAttributes = UseDraggableReturn["attributes"];

type Props = {
  info: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  completedTodos: Todo[];
  setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  type: "active" | "completed";
  listeners: SyntheticListenerMap | undefined;
  attributes: DraggableAttributes;
};

const SingleTodo: React.FC<Props> = ({
  info,
  todos,
  setTodos,
  completedTodos,
  setCompletedTodos,
  type,
  listeners,
  attributes,
}) => {
  const [edit, setEdit] = useState<boolean>(false);
  const [editTodo, setEditTodo] = useState<string>(info.todo);
  const handleDone = (id: string) => {
    if (type === "active") {
      setTodos(todos.filter((todo) => todo.id !== id));
      setCompletedTodos([...completedTodos, { ...info, isDone: true }]);
    } else {
      setCompletedTodos(completedTodos.filter((todo) => todo.id !== id));
      setTodos([...todos, { ...info, isDone: false }]);
    }
  };

  const handleDelete = (id: string) => {
    if (type === "active") {
      setTodos(todos.filter((todo) => todo.id !== id));
    } else {
      setCompletedTodos(completedTodos.filter((todo) => todo.id !== id));
    }
  };

  const handleEdit = (e: React.FormEvent, id: string) => {
    e.preventDefault();

    if (type === "active") {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, todo: editTodo } : todo
        )
      );
    } else {
      setCompletedTodos(
        completedTodos.map((todo) =>
          todo.id === id ? { ...todo, todo: editTodo } : todo
        )
      );
    }

    setEdit(false);
  };

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, [edit]);

  return (
    <form
      className="flex items-center md:flex-row rounded-[5px] p-[20px] mt-[15px] bg-yellow-400 flex-wrap hover:shadow-[0_0_5px_black]"
      onSubmit={(e) => handleEdit(e, info.id)}
    >
      {edit ? (
        <input
          ref={inputRef}
          value={editTodo}
          onChange={(e) => setEditTodo(e.target.value)}
          className="flex flex-1 p-[5px] border-none text-[20px] focus: outline-none focus: bg-slate-200"
        />
      ) : info.isDone ? (
        <s
          className="flex flex-1 p-[5px] border-none text-[20px] focus: outline-none overflow-hidden"
          {...attributes}
          {...listeners}
        >
          {info.todo}
        </s>
      ) : (
        <span
          className="flex flex-1 p-[5px] border-none text-[20px] focus: outline-none overflow-hidden"
          {...attributes}
          {...listeners}
        >
          {info.todo}
        </span>
      )}

      <div className="flex items-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleDone(info.id);
          }}
          className="ml-[10px] text-[25px] cursor-pointer"
        >
          <MdDone />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleDelete(info.id);
          }}
          className="ml-[10px] text-[25px] cursor-pointer"
        >
          <AiFillDelete />
        </button>
        <button
          type={edit ? "button" : "submit"}
          onClick={() => {
            if (edit === false && info.isDone === false) {
              setEdit((prev) => !prev);
            }
          }}
          className="ml-[10px] text-[25px] cursor-pointer"
        >
          <AiFillEdit />
        </button>
      </div>
    </form>
  );
};

export default SingleTodo;
