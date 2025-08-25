import React, { useState } from "react";
import "./NewTask.css";
import PlusIcon from "../../assets/PlusIcon";

const NewTask = ({ handleAddTask }) => {
  const [todoTitle, setTodoTitle] = useState("");
  const [inputError, setInputError] = useState("");

  const handleSubmitTask = () => {
    if (todoTitle.length === 0) {
      setInputError("Todo title cannot be empty");
    } else if (todoTitle.length > 30) {
      setInputError("Todo title cannot exceed 30 characters");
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
          placeholder="Enter a todo..."
          value={todoTitle}
          onChange={(e) => {
            setInputError("");
            setTodoTitle(e.target.value);
          }}
        />
        {inputError && <span className="add__task__error">{inputError}</span>}
      </div>

      <button className="add__task__button" onClick={handleSubmitTask}>
        <PlusIcon />
        Add Todo
      </button>
    </div>
  );
};

export default NewTask;
