import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import SingleTodo from "./SingleTodo";
import type { Todo } from "../model";

interface DraggableItemProps {
  info: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  completedTodos: Todo[];
  setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  type: "active" | "completed";
}

const DraggableItem: React.FC<DraggableItemProps> = ({
  info,
  todos,
  setTodos,
  completedTodos,
  setCompletedTodos,
  type,
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: info.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-2 my-2 rounded-lg shadow cursor-grab"
    >
      <SingleTodo
        info={info}
        todos={todos}
        setTodos={setTodos}
        completedTodos={completedTodos}
        setCompletedTodos={setCompletedTodos}
        type={type}
        listeners={listeners}
        attributes={attributes}
      />
    </div>
  );
};

export default DraggableItem;
