import React, { useMemo, useState } from "react";
import "./TasksFilters.css";

const TasksFilters = ({ categorizedList, activeFilter, setActiveFilter }) => {
  return (
    <div className="tasks__filters__container">
      {categorizedList.map((value) => (
        <button
          key={value.name}
          className={`tasks__filter__button ${
            activeFilter === value.name ? "tasks__filter__button--active" : ""
          }`}
          onClick={() => setActiveFilter(value.name)}
        >
          <span className="tasks__filter__name">{value.name}</span>
          <span className="tasks__filter__count">{value.count}</span>
        </button>
      ))}
    </div>
  );
};

export default TasksFilters;
