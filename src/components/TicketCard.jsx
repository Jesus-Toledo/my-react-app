import React from "react";

const TicketCard = ({ card, flashEffect, onOpenModal }) => {
  const getTicketColor = (ticket) => {
    if (!ticket.ticketColor) return "bg-blue-500 hover:bg-blue-600";

    switch (ticket.ticketColor) {
      case "green":
        return "bg-green-500 hover:bg-green-600";
      case "orange":
        return "bg-orange-500 hover:bg-orange-600";
      case "red":
        return "bg-red-500 hover:bg-red-600";
      default:
        return "bg-blue-500 hover:bg-blue-600";
    }
  };

  const getFlashClass = (ticket) => {
    if (flashEffect.id !== ticket.id) return "";

    switch (flashEffect.color) {
      case "green":
        return "flash-green";
      case "orange":
        return "flash-orange";
      case "red":
        return "flash-red";
      case "blue":
        return "flash-blue";
      default:
        return "";
    }
  };

  const formatTime = (seconds) => {
    if (!seconds) return "00:00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div
      onClick={() => onOpenModal(card)}
      className={`${getTicketColor(card)} ${getFlashClass(card)} ${
        card.isPaused ? "paused-overlay opacity-80" : ""
      } text-white rounded-lg p-3 text-center cursor-pointer transition duration-200 hover:shadow-md transform hover:scale-105 relative`}
    >
      <div className="font-bold text-sm">{card.Ticket}</div>
      <div className="text-xs opacity-80 mt-1">
        {formatTime(card.secondsElapsed || 0)}
      </div>
      {card.escalaciones && card.escalaciones.length > 0 && (
        <div className="absolute -top-1 -right-1 bg-gray-600 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
          {card.escalaciones.length}
        </div>
      )}
    </div>
  );
};

export default TicketCard;
