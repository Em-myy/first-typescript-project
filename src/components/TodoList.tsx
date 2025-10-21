import type { Todo } from "../model";
import DroppableColumn from "./DroppableColumn";
import DraggableItem from "./DraggableItem";
import { DndContext, closestCenter } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";

interface Props {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  completedTodos: Todo[];
  setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}
const TodoList: React.FC<Props> = ({
  todos,
  setTodos,
  completedTodos,
  setCompletedTodos,
}) => {
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;
    if (active.id === over.id) return;

    const activeTodo =
      todos.find((info) => info.id === active.id) ||
      completedTodos.find((info) => info.id === active.id);

    if (!activeTodo) return;

    const isActiveSource = todos.some((info) => info.id === active.id);
    const isActiveTarget = over.id === "active";

    if (isActiveSource && !isActiveTarget) {
      setTodos((prev) => prev.filter((info) => info.id !== active.id));
      setCompletedTodos((prev) => [...prev, { ...activeTodo, isDone: true }]);
    } else if (!isActiveSource && isActiveTarget) {
      setCompletedTodos((prev) =>
        prev.filter((inifo) => inifo.id !== active.id)
      );
      setTodos((prev) => [...prev, { ...activeTodo, isDone: false }]);
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex flex-col md:flex-row gap-y-6 md:gap-y-0 md:justify-evenly w-screen md:w-[90%] p-4">
        <DroppableColumn id="active">
          <div className="flex flex-col bg-[rgb(50,195,205)] rounded-[5px] w-[100%] px-2">
            <span className="text-2xl text-center text-white">
              Active Tasks
            </span>
            <div className="px-4 pb-4">
              {todos.map((info) => (
                <DraggableItem
                  info={info}
                  key={info.id}
                  todos={todos}
                  setTodos={setTodos}
                  completedTodos={completedTodos}
                  setCompletedTodos={setCompletedTodos}
                  type="active"
                />
              ))}
            </div>
          </div>
        </DroppableColumn>

        <DroppableColumn id="completed">
          <div className="flex flex-col bg-red-700 rounded-[5px] w-[100%] px-2">
            <span className="text-2xl text-center text-white">
              Completed Tasks
            </span>
            <div className="px-4 pb-4">
              {completedTodos.map((info) => (
                <DraggableItem
                  info={info}
                  key={info.id}
                  todos={todos}
                  setTodos={setTodos}
                  completedTodos={completedTodos}
                  setCompletedTodos={setCompletedTodos}
                  type="completed"
                />
              ))}
            </div>
          </div>
        </DroppableColumn>
      </div>
    </DndContext>
  );
};

export default TodoList;

{
  /*
    <div className="flex justify-evenly gap-x-4 flex-wrap p-4">
      {todos.map((info) => {
        return (
          <SingleTodo
            info={info}
            key={info.id}
            todos={todos}
            setTodos={setTodos}
          />
        );
      })}
    </div>
    */
}
