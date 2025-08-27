import React, { useState } from "react";
import "./NewTask.css";
import PlusIcon from "../../assets/PlusIcon";
import LoadingSpinner from "../loading-spinner/LoadingSpinner";

const NewTask = ({ handleAddTask, addTaskPending }) => {
  const [todoTitle, setTodoTitle] = useState("");
  const [inputError, setInputError] = useState("");

  const handleSubmitTask = () => {
    if (todoTitle.length === 0) {
      setInputError("Todo title cannot be empty");
    } else if (todoTitle.length > 70) {
      setInputError("Todo title cannot exceed 70 characters");
    } else {
      handleAddTask({
        title: todoTitle,
        completed: false,
      });
      setTodoTitle("");
    }
  };
  return (
    <div className="add__task__container">
      <div className="add__task__input__container">
        <input
          className="add__task__input"
          type="text"
          placeholder="Add something to your list..."
          value={todoTitle}
          onChange={(e) => {
            setInputError("");
            setTodoTitle(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmitTask();
            }
          }}
          disabled={addTaskPending}
        />
        {inputError && <span className="add__task__error">{inputError}</span>}
      </div>

      <button
        className="add__task__button"
        onClick={handleSubmitTask}
        disabled={addTaskPending}
      >
        {addTaskPending ? <LoadingSpinner size="small" /> : <PlusIcon />}
        Add Todo
      </button>
    </div>
  );
};

export default NewTask;
