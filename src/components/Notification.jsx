import React from "react";

const Notification = ({ notification, index, onRemove }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-lg border-l-4 p-4 transform transition-all duration-300 ${
        notification.color === "blue"
          ? "border-blue-500"
          : notification.color === "green"
          ? "border-green-500"
          : notification.color === "orange"
          ? "border-orange-500"
          : "border-red-500"
      }`}
      style={{
        transform: `translateY(${index * 10}px)`,
        boxShadow:
          "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      }}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center mb-1">
            <div
              className={`w-3 h-3 rounded-full mr-2 ${
                notification.color === "blue"
                  ? "bg-blue-500"
                  : notification.color === "green"
                  ? "bg-green-500"
                  : notification.color === "orange"
                  ? "bg-orange-500"
                  : "bg-red-500"
              }`}
            ></div>
            <span className="font-semibold text-gray-800">
              Ticket #{notification.ticket}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">{notification.message}</p>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Tiempo: {notification.time}</span>
            <span>{notification.timestamp}</span>
          </div>
        </div>
        <button
          onClick={() => onRemove(notification.id)}
          className="ml-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Notification;
