import type { ChangeEvent, FC } from "react";
import { useState } from "react";
import "./App.css";
import type { ITask } from "./interfaces";
import TodoTask from "./Components/TodoTask";

const App: FC = () => {

  const [task, setTask] = useState<string>("")
  const [deadline, setDeadline] = useState<number>(0)
  const [todoList, setTodoList] = useState<ITask[]>([])


  const handelChange = (e: ChangeEvent<HTMLInputElement>): void => {
    if (e.target.name === "task"){
      setTask(e.target.value)
    } else{
      setDeadline(Number(e.target.value))
    }
  }

  const addTask = (): void =>{
    const newTask = {taskName: task, deadline: deadline}
    setTodoList([...todoList, newTask])
    setTask("");
    setDeadline(0);
  }

  const completeTask = (taskNameToDelete: string): void =>{
    setTodoList(todoList.filter((task) =>{
      return task.taskName != taskNameToDelete
    }))
  }

  return (
    <>
      <div className="App">
        <div className="header">
          <div className="inputContainer">
            <input name="task" type="text" value={task} placeholder="Task..."  onChange={handelChange}/>
            <input name="deadline" type="number" value={deadline} placeholder="Deadline (in Days)..." onChange={handelChange}/>
          </div>
    
          <button onClick={addTask}>Add Task</button>
          
        </div>
        
        <div className="todolist">
          {todoList.map((task: ITask, key: number) =>{
           return <TodoTask key={key} task={task} completeTask={completeTask} />
          })}
        </div>
      </div>
    </>
  );
};

export default App;
