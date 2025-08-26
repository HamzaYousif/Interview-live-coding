import React from "react";
import "./TasksList.css";
import DeleteIcon from "../../assets/DeleteIcon";
import { formatDate } from "../../utils";

const TasksList = ({
  filteredList,
  handleUpdateTask,
  setDeleteDialogInfo,
  updateTaskPending,
  tasksError,
}) => {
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
            <div className="empty__icon">{tasksError ? "🚫" : "📝"} </div>
            <h3 className="empty__state__title">
              {tasksError
                ? "An error occurred while fetching your tasks"
                : "No tasks found"}
            </h3>
            <p className="empty__state__sub__title">
              {tasksError
                ? "We will try to fix the issue as soon as possible"
                : " Add your first task above to get started!"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksList;
