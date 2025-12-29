import { Edit, Edit2, Icon, Plus, Trash2 } from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { useRef, useState, type FormEvent } from "react";
import { Separator } from "./components/ui/separator";
import { Switch } from "./components/ui/switch";

type todosType = {
  id: number;
  task: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<todosType[]>([]);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [data, setData] = useState({
    task: "",
  });

  const completedTask = todos.filter((todo) => todo.completed);
  const pendingTask = todos.filter((todo) => !todo.completed);

  const handleTaskSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (data.task.length === 0) {
      return;
    }

    const myTask = {
      id: todos.length + 1,
      task: data.task,
      completed: false,
    };

    setTodos((prev) => [...prev, myTask]);
    setData(() => ({ task: "" }));
  };

  const handleToggle = (todo: todosType, checked: boolean) => {
    setTodos((prev) =>
      prev.map((singleTodo) =>
        singleTodo.id === todo.id
          ? { ...singleTodo, completed: checked }
          : singleTodo
      )
    );
  };

  const handleDelete = (todo: todosType) => {
    setTodos((prev) => prev.filter((singleTodo) => singleTodo.id !== todo.id));
  };

  console.log(todos);

  return (
    <>
      <section className="w-full min-h-screen  grid place-items-center px-4">
        <div className="w-full sm:w-xl md:w-2xl p-5 border shadow-sm rounded-lg">
          <form
            onSubmit={handleTaskSubmit}
            className="flex flex-col sm:flex-row w-full items-center gap-3"
          >
            <Input
              value={data.task}
              name="task"
              onChange={(e) => setData(() => ({ task: e.target.value }))}
              type="text"
              placeholder="What you want to do?"
            />
            <Button type="submit" variant="default" className="cursor-pointer">
              <Plus></Plus> Add Task
            </Button>
          </form>

          <TodoLists
            todos={pendingTask}
            label="Pending Tasks"
            handleToggle={handleToggle}
            handleDelete={handleDelete}
            openModal={() => {
              setOpenModal(!openModal);
            }}
          ></TodoLists>

          <TodoLists
            todos={completedTask}
            label="Completed Tasks"
            handleToggle={handleToggle}
            handleDelete={handleDelete}
            openModal={() => {
              setOpenModal(!openModal);
            }}
          ></TodoLists>

          <Modal
            open={openModal}
            onClose={() => setOpenModal(prev=>!prev)}
          ></Modal>
        </div>
      </section>
    </>
  );
}

type todoProps = {
  todos: todosType[];
  label: string;
  handleToggle: (todo: todosType, checked: boolean) => void;
  handleDelete: (todo: todosType) => void;
  openModal: (todo: todosType) => void;
};

const TodoLists = ({
  todos,
  label,
  handleToggle,
  handleDelete,
  openModal,
}: todoProps) => {
  if (todos.length === 0) {
    return null;
  }
  return (
    <>
      <div>
        <div className="flex gap-2 items-center whitespace-nowrap overflow-hidden mt-8 mb-5">
          {label}
          <Separator></Separator>
        </div>
        <div className="flex flex-col gap-3">
          {todos.map((todo) => (
            <div className="p-3 shadow-sm rounded-lg" key={todo.id}>
              <div className="flex justify-between items-center">
                <p className={`${todo.completed && "line-through"}`}>
                  {todo.task}
                </p>
                <div className="flex items-center gap-3">
                  <Button
                    variant="destructive"
                    size="icon"
                    className="cursor-pointer"
                    onClick={() => openModal(todo)}
                  >
                    <Edit></Edit>
                  </Button>

                  <Switch
                    checked={todo.completed}
                    onCheckedChange={(checked) => handleToggle(todo, checked)}
                    className="cursor-pointer"
                  ></Switch>

                  <Button
                    variant="destructive"
                    size="icon"
                    className="cursor-pointer"
                    onClick={() => handleDelete(todo)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

type modalProps = {
  open: boolean;
  onClose: () => void;
};

const Modal = ({ open, onClose }: modalProps) => {
  const modalRef=useRef<HTMLDivElement | null>(null)

  const handleCloseModal=(e:React.MouseEvent<HTMLDivElement>)=>{
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
  }

  if(!open){
    return
  }
  return <>
  <div onClick={handleCloseModal} className="fixed top-0 left-0 w-full min-h-screen bg-black/50 backdrop-blur-2xl grid place-items-center">
    <div ref={modalRef} className="bg-white p-5 max-w-2xl w-full rounded-lg">
      hhhh
    </div>
  </div>

  </>;
};

export default App;
