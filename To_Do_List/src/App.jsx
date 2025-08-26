import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { addTask, deleteTask, fetchTasks, updateTask } from "./service/todo";
import TaskSummaryCards from "./components/summary-cards/TaskSummaryCards";
import NewTask from "./components/new-task/NewTask";
import TasksFilters from "./components/tasks-filters/TasksFilters";
import TasksList from "./components/tasks-list/TasksList";
import DeleteDialog from "./components/delete-dialog/DeleteDialog";
import LoadingSpinner from "./components/loading-spinner/LoadingSpinner";
import { useTasks } from "./hooks/get-tasks";
import { useAddTask } from "./hooks/add-task";
import { useUpdateTask } from "./hooks/update-task";
import { useDeleteTask } from "./hooks/delete-task";
import { toast } from "react-hot-toast";

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [activeFilter, setActiveFilter] = useState("Total");
  const [deleteDialogInfo, setDeleteDialogInfo] = useState({
    isDialogOpen: false,
    task: {},
  });

  const {
    data: tasks,
    isLoading: isTasksLoading,
    error: tasksError,
  } = useTasks();

  const {
    mutate: mutateAddTask,
    isPending: addTaskPending,
    error: addTaskError,
  } = useAddTask();

  const {
    mutate: mutateUpdateTask,
    isPending: updateTaskPending,
    error: updateTaskError,
  } = useUpdateTask();

  const {
    mutate: mutateDeleteTask,
    isPending: deleteTaskPending,
    error: deleteTaskError,
  } = useDeleteTask();

  useEffect(() => {
    setTasksList(tasks || []);
  }, [tasks]);

  const categorizedList = useMemo(() => {
    const total = tasksList?.length || 0;
    const completed = tasksList?.filter((task) => task.completed).length || 0;
    const active = total - completed;

    return [
      { name: "Total", count: total, icon: "total" },
      { name: "Completed", count: completed, icon: "completed" },
      { name: "Active", count: active, icon: "active" },
    ];
  }, [tasksList]);

  const filteredList = useMemo(() => {
    if (activeFilter === "Total") return tasksList;
    if (activeFilter === "Active")
      return [...tasksList].filter((task) => !task.completed);
    if (activeFilter === "Completed")
      return [...tasksList].filter((task) => task.completed);
  }, [tasksList, activeFilter]);

  const handleAddTask = (newTask) => {
    const now = new Date();
    const created_at = now.toISOString().replace("Z", "") + "000Z";
    newTask.id = now.getTime();
    newTask.created_at = created_at;
    setTasksList((prev) => [...prev, newTask]);
    mutateAddTask(newTask, {
      onSuccess: () => {
        toast.success("Task added successfully!");
      },
      onError: (error) => {
        toast.error(`Failed to add task: ${error.message}`);
        setTasksList((prev) => prev.filter((task) => task.id !== newTask.id));
      },
    });
  };

  const handleUpdateTask = async (updatedTask) => {
    setTasksList((prev) =>
      prev.map((prevTask) => {
        if (prevTask.id === updatedTask.id)
          return { ...prevTask, completed: !prevTask.completed };
        else return prevTask;
      })
    );
    mutateUpdateTask(updatedTask, {
      onSuccess: () => {
        toast.success("Task updated successfully!");
      },
      onError: (error) => {
        toast.error(`Failed to update task: ${error.message}`);
        //  Revert the optimistic update
      },
    });
  };

  const handleDeleteTask = async () => {
    const taskId = deleteDialogInfo.task?.id;
    setDeleteDialogInfo({
      isDialogOpen: false,
      task: {},
    });
    setTasksList((prev) => prev.filter((prevTask) => prevTask.id !== taskId));
    mutateDeleteTask(taskId, {
      onSuccess: () => {
        toast.success("Task updated successfully!");
      },
      onError: (error) => {
        toast.error(`Failed to delete task: ${error.message}`);
        //  Revert the optimistic update
      },
    });
  };

  const dataFetchedSuccessfully = !tasksError && !isTasksLoading;

  return (
    <div className="todo__container">
      {isTasksLoading && (
        <div className="spinner__container">
          <LoadingSpinner size="xlarge" />
        </div>
      )}
      {tasksError && <p className="todo__error">{tasksError.message}</p>}
      {dataFetchedSuccessfully && (
        <>
          <header className="todo__header">
            <p className="todo__title">TODO LIST</p>
            <p className="todo__subtitle">Stay organized and get things done</p>
          </header>
          <main className="todo__main">
            <TaskSummaryCards categorizedList={categorizedList} />
            <NewTask
              handleAddTask={handleAddTask}
              addTaskPending={addTaskPending}
            />
            <TasksFilters
              categorizedList={categorizedList}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            <TasksList
              filteredList={filteredList}
              handleUpdateTask={handleUpdateTask}
              setDeleteDialogInfo={setDeleteDialogInfo}
              updateTaskPending={updateTaskPending}
            />
            <DeleteDialog
              isOpen={deleteDialogInfo.isDialogOpen}
              onClose={() => {
                setDeleteDialogInfo((prev) => {
                  return { ...prev, isDialogOpen: false };
                });
              }}
              taskName={deleteDialogInfo.task?.title}
              onConfirm={() => {
                handleDeleteTask();
              }}
            />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
