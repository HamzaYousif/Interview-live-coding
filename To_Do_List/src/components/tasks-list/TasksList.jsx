import React from "react";
import "./TasksList.css";
import DeleteIcon from "../../assets/DeleteIcon";

const TasksList = ({
  filteredList,
  handleUpdateTask,
  setDeleteDialogInfo,
  updateTaskPending,
}) => {
  const formatDate = (dateString) => {
    try {
      const cleanedDateString = dateString.replace(/\.\d+Z$/, "Z");
      const date = new Date(cleanedDateString);

      if (isNaN(date.getTime())) {
        throw new Error("Invalid date");
      }

      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      const diffMinutes = Math.floor(diffTime / (1000 * 60));

      if (diffMinutes < 1) {
        return "Just now";
      } else if (diffMinutes < 60) {
        return `${diffMinutes} min ago`;
      } else if (diffHours < 24) {
        return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
      } else if (diffDays === 1) {
        return "Yesterday";
      } else if (diffDays < 7) {
        return `${diffDays} days ago`;
      } else {
        return date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year:
            date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
        });
      }
    } catch (error) {
      console.warn("Error formatting date:", dateString, error);
      return "Unknown date";
    }
  };

  return (
    <div className="tasks__list">
      {filteredList.map((task) => (
        <div
          key={task.id}
          className={`task__card ${task.completed ? "completed__task" : ""}`}
        >
          <div className="task__content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => !updateTaskPending && handleUpdateTask(task)}
              className="task__checkbox"
              readOnly={updateTaskPending}
            />
            <div className="task__details">
              <span
                className={`task__title ${
                  task.completed ? "task__completed" : ""
                }`}
              >
                {task.title}
              </span>
              <span className="task__date">{formatDate(task.created_at)}</span>
            </div>
          </div>

          <div className="task__actions">
            <button
              className="task__delete__btn"
              onClick={() => {
                setDeleteDialogInfo({
                  isDialogOpen: true,
                  task,
                });
              }}
            >
              <DeleteIcon />
            </button>
          </div>
        </div>
      ))}

      {filteredList.length === 0 && (
        <div className="task__list__empty">
          <div className="empty__state">
            <div className="empty__icon">📝</div>
            <h3 className="empty__state__title">No tasks found</h3>
            <p className="empty__state__sub__title">
              Add your first task above to get started!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksList;
