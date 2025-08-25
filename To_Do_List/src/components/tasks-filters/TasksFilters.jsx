import React, { useMemo, useState } from "react";
import "./TasksFilters.css";

const TasksFilters = ({ tasksList, onFilterChange }) => {
  const [activeFilter, setActiveFilter] = useState("Total");

  const filtersData = useMemo(() => {
    const total = tasksList?.length || 0;
    const completed = tasksList?.filter((task) => task.completed).length || 0;
    const active = total - completed;

    return [
      { name: "Total", count: total },
      { name: "Completed", count: completed },
      { name: "Active", count: active },
    ];
  }, [tasksList]);

  const handleClick = (name) => {
    setActiveFilter(name);
    if (onFilterChange) onFilterChange(name);
  };

  return (
    <div className="tasks__filters__container">
      {filtersData.map((value) => (
        <button
          key={value.name}
          className={`tasks__filter__button ${
            activeFilter === value.name ? "tasks__filter__button--active" : ""
          }`}
          onClick={() => handleClick(value.name)}
        >
          <span className="tasks__filter__name">{value.name}</span>
          <span className="tasks__filter__count">{value.count}</span>
        </button>
      ))}
    </div>
  );
};

export default TasksFilters;
