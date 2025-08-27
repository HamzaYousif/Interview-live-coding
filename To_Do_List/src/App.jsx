import { useEffect, useMemo, useState } from "react";
import "./App.css";
import TaskSummaryCards from "./components/summary-cards/TaskSummaryCards";
import NewTask from "./components/new-task/NewTask";
import TasksFilters from "./components/tasks-filters/TasksFilters";
import TasksList from "./components/tasks-list/TasksList";
import DeleteDialog from "./components/delete-dialog/DeleteDialog";
import LoadingSpinner from "./components/loading-spinner/LoadingSpinner";
import { useGetTasks, useAddTask, useDeleteTask, useUpdateTask } from "./hooks";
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
  } = useGetTasks();

  const { mutate: mutateAddTask, isPending: addTaskPending } = useAddTask();

  const { mutate: mutateUpdateTask, isPending: updateTaskPending } =
    useUpdateTask();

  const { mutate: mutateDeleteTask } = useDeleteTask();

  useEffect(() => {
    setTasksList(tasks?.todos || []);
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
    switch (activeFilter) {
      case "Active":
        return tasksList.filter((task) => !task.completed);
      case "Completed":
        return tasksList.filter((task) => task.completed);
      default:
        return tasksList;
    }
  }, [tasksList, activeFilter]);

  const handleAddTask = (newTask) => {
    const now = new Date();
    const created_at = now.toISOString().replace("Z", "") + "000Z";
    const tempTask = { ...newTask, id: now.getTime(), created_at }; // temporary ID for optimistic update
    const previousTasks = [...tasksList];

    setTasksList((prev) => [...prev, tempTask]);

    mutateAddTask(newTask.title, {
      onSuccess: (taskFromServer) => {
        toast.success("Task added successfully!");
        setTasksList((prev) =>
          prev.map((t) => (t.id === tempTask.id ? taskFromServer : t))
        );
      },
      onError: (error) => {
        toast.error(`Failed to add task: ${error.message}`);
        setTasksList(previousTasks);
      },
    });
  };

  const handleUpdateTask = async (updatedTask) => {
    const previousTasks = [...tasksList];

    setTasksList((prev) =>
      prev.map((prevTask) => {
        if (prevTask.id === updatedTask.id)
          return { ...prevTask, completed: !prevTask.completed };
        else return prevTask;
      })
    );

    mutateUpdateTask(updatedTask, {
      onSuccess: (taskFromServer) => {
        toast.success("Task updated successfully!");
        setTasksList((prev) =>
          prev.map((t) => (t.id === taskFromServer.id ? taskFromServer : t))
        );
      },
      onError: (error) => {
        toast.error(`Failed to update task: ${error.message}`);
        setTasksList(previousTasks);
      },
    });
  };

  const handleDeleteTask = async () => {
    const previousTasks = [...tasksList];

    const taskId = deleteDialogInfo.task?.id;
    setDeleteDialogInfo({
      isDialogOpen: false,
      task: {},
    });
    setTasksList((prev) => prev.filter((prevTask) => prevTask.id !== taskId));
    mutateDeleteTask(taskId, {
      onSuccess: () => {
        toast.success("Task deleted successfully!");
      },
      onError: (error) => {
        toast.error(`Failed to delete task: ${error.message}`);
        setTasksList(previousTasks);
      },
    });
  };

  return (
    <div className="todo__container">
      {isTasksLoading && (
        <div className="spinner__container">
          <LoadingSpinner size="xlarge" />
          <p className="spinner__text">Fetching your tasks, please wait...</p>
        </div>
      )}
      {!isTasksLoading && (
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
              tasksError={tasksError}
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
