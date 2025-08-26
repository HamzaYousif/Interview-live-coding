import React from "react";
import "./DeleteDialog.css";
import WarningIcon from "../../assets/WarningIcon";

const DeleteDialog = ({ isOpen, onClose, onConfirm, taskName }) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    }
    if (e.key === "Enter") {
      onConfirm();
    }
  };

  return (
    <div
      className="dialog__overlay"
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="dialog__container">
        <div className="dialog__header">
          <h3 className="dialog__title">
            <WarningIcon />
            Delete Todo
          </h3>
          <button
            className="dialog__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        <div className="dialog__content">
          <p className="dialog__message">
            Are you sure you want to delete "
            <span className="dialog__task">{taskName}</span>"?
            <br /> This action cannot be undone.
          </p>
        </div>

        <div className="dialog__actions">
          <button
            className="dialog-button dialog__button__cancel"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="dialog-button dialog__button__confirm"
            onClick={onConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDialog;
