import { useEffect, useState } from "react";
import "./App.css";
import { addTask, fetchTasks } from "./service/todo";
import TaskSummaryCards from "./components/summary-cards/TaskSummaryCards";
import NewTask from "./components/new-task/NewTask";
import TasksFilters from "./components/tasks-filters/TasksFilters";

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getTasks = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetchTasks();
        setTasksList(response);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    getTasks();
  }, []);

  const handleAddTask = async (newItem) => {
    try {
      const response = await addTask(newItem);
      if (response) {
        setTasksList((prev) => [...prev, response]);
      }
    } catch (error) {
      console.error("Failed to add task:", error);
    }
  };

  const dataFetchedSuccessfully = !error && !isLoading;
  return (
    <div className="todo__container">
      {isLoading && <p className="todo__loading">Loading...</p>}
      {error && <p className="todo__error">{error.message}</p>}
      {dataFetchedSuccessfully && (
        <>
          <header className="todo__header">
            <p className="todo__title">TODO LIST</p>
            <p className="todo__subtitle">Stay organized and get things done</p>
          </header>
          <main className="todo__main">
            <TaskSummaryCards tasksList={tasksList} />
            <NewTask handleAddTask={handleAddTask} />
            <TasksFilters tasksList={tasksList} />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
