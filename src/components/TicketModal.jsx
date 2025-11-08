import React from "react";

const TicketModal = ({
  selectedCard,
  isPaused,
  flashEffect,
  onClose,
  onEscalar,
  onPauseResume,
  onCerrarTicket,
  getTimeSinceCreation,
  formatTime,
}) => {
  const getModalHeaderColor = (ticket) => {
    if (!ticket.ticketColor) return "bg-blue-600";

    switch (ticket.ticketColor) {
      case "green":
        return "bg-green-600";
      case "orange":
        return "bg-orange-600";
      case "red":
        return "bg-red-600";
      default:
        return "bg-blue-600";
    }
  };

  const getModalBodyColor = (ticket) => {
    if (!ticket.ticketColor) return "bg-blue-50";

    switch (ticket.ticketColor) {
      case "green":
        return "bg-green-50";
      case "orange":
        return "bg-orange-50";
      case "red":
        return "bg-red-50";
      default:
        return "bg-blue-50";
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div
        className={`rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto ${
          flashEffect.id === selectedCard.id ? "modal-flash" : ""
        }`}
      >
        {/* Encabezado con color sincronizado */}
        <div
          className={`${getModalHeaderColor(
            selectedCard
          )} p-4 relative transition-colors duration-500`}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-white hover:text-gray-200 transition duration-200"
          >
            <svg
              className="w-6 h-6"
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
          <h3 className="text-white text-xl font-semibold pr-8">
            Ticket: {selectedCard.Ticket}
          </h3>
          <p className="text-white text-sm mt-1 opacity-90">
            {selectedCard.Titulo}
          </p>
          {isPaused && (
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-bold">
              PAUSADO
            </div>
          )}
        </div>

        {/* Cuerpo con color de fondo sincronizado */}
        <div
          className={`${getModalBodyColor(
            selectedCard
          )} p-6 space-y-4 transition-colors duration-500`}
        >
          {/* Información del ticket */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Usuario</p>
              <p className="text-gray-800 font-medium">
                {selectedCard.Usuario}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Prioridad</p>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  selectedCard.Prioridad === "Alta" ||
                  selectedCard.Prioridad === "Crítica"
                    ? "bg-red-100 text-red-800"
                    : selectedCard.Prioridad === "Media"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {selectedCard.Prioridad}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Fecha de creación</p>
              <p className="text-gray-800 font-medium">{selectedCard.Fecha}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Hora de creación</p>
              <p className="text-gray-800 font-medium">{selectedCard.Hora}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600">Tipo de alarma</p>
            <p className="text-gray-800 font-medium">{selectedCard.Alarma}</p>
          </div>

          {/* Tiempo transcurrido */}
          <div
            className={`bg-white bg-opacity-70 p-4 rounded-lg border border-gray-200 ${
              isPaused ? "border-yellow-400 bg-yellow-50" : ""
            }`}
          >
            <p className="text-sm text-gray-600 mb-2">Tiempo transcurrido</p>
            <div className="text-2xl font-mono font-bold text-gray-800 text-center">
              {formatTime(getTimeSinceCreation(selectedCard.fechaCreacion))}
            </div>
            {isPaused && (
              <div className="text-center mt-2">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  ⏸️ Contador pausado
                </span>
              </div>
            )}
          </div>

          {/* Botones de acción */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={onEscalar}
              className="flex-1 bg-gray-700 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Escalar
            </button>
            <button
              onClick={onPauseResume}
              className={`flex-1 font-medium py-2 px-4 rounded-md transition duration-200 ${
                isPaused
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-yellow-500 hover:bg-yellow-600 text-white"
              }`}
            >
              {isPaused ? "Proseguir" : "En Espera"}
            </button>
          </div>

          {/* Historial de escalaciones */}
          {selectedCard.escalaciones &&
            selectedCard.escalaciones.length > 0 && (
              <div className="border-t border-gray-300 pt-4 mt-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Historial de Escalaciones ({selectedCard.escalaciones.length})
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {selectedCard.escalaciones.map((escalacion) => (
                    <div
                      key={escalacion.id}
                      className="bg-white bg-opacity-80 p-3 rounded-lg border border-gray-200"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-sm font-medium text-gray-800">
                          {escalacion.mensaje}
                        </span>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {escalacion.timestamp}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        Tiempo: {escalacion.tiempo}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Botón Cerrar Ticket */}
          <div className="border-t border-gray-300 pt-4 mt-4">
            <button
              onClick={onCerrarTicket}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition duration-200 text-sm"
            >
              Cerrar Ticket
            </button>
            <p className="text-xs text-gray-500 text-center mt-2">
              Esta acción eliminará permanentemente el ticket
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
