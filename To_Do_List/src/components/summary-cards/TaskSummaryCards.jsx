import React, { useMemo } from "react";
import "./TaskSummaryCards.css";
import TotalIcon from "../../assets/TotalIcon";
import CompletedIcon from "../../assets/CompletedIcon";
import ActiveIcon from "../../assets/ActiveIcon";

const Card = ({ tasksList }) => {
  const cardsData = useMemo(() => {
    const total = tasksList?.length || 0;
    const completed = tasksList?.filter((task) => task.completed).length || 0;
    const active = total - completed;

    return [
      { name: "Total", count: total, icon: "total" },
      { name: "Completed", count: completed, icon: "completed" },
      { name: "Active", count: active, icon: "active" },
    ];
  }, [tasksList]);

  const renderIcon = (type) => {
    switch (type) {
      case "total":
        return <TotalIcon />;
      case "completed":
        return <CompletedIcon />;
      case "active":
        return <ActiveIcon />;
      default:
        return null;
    }
  };

  return (
    <div className="summary__cards__container">
      {cardsData.map((card) => (
        <div key={card.name} className="summary__card">
          <div className="summary__card__info">
            <p className="summary__card__name">{card.name}</p>
            <p className="summary__card__count">{card.count}</p>
          </div>
          <div className="summary__card__icon">{renderIcon(card.icon)}</div>
        </div>
      ))}
    </div>
  );
};

export default Card;
