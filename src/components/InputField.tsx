import { useRef } from "react";

interface Props {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e: React.FormEvent) => void;
}

const InputField: React.FC<Props> = ({ todo, setTodo, handleAdd }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <form
      className="flex w-screen md:w-[50%] relative items-center"
      onSubmit={(e) => {
        handleAdd(e);
        inputRef.current?.blur();
      }}
    >
      <input
        type="text"
        placeholder="Enter a task?"
        className="w-full md:w-[100%] rounded-full py-[20px] px-[30px] text-[25px] border-none transition duration-200 shadow-[inset_0_0_5px_black] bg-white focus:shadow-[0_0_10px_1000px_rgba(0,0,0,0.5)] focus:outline-none overflow-x-scroll whitespace-nowrap"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        ref={inputRef}
      />
      <button
        type="submit"
        className="absolute w-[50px] h-[50px] m-[12px] rounded-[50px] right-[0] border-none text-[15px] bg-[#2f74c0] color-white transition duration-200 shadow-[0_0_10px_black] cursor-pointer hover:bg-[#388ae2] active:scale-125 active:shadow-[0_0_5px_black]"
      >
        Go
      </button>
    </form>
  );
};

export default InputField;
