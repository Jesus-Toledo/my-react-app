import React, { useState, useEffect, useRef } from "react";
import TicketForm from "./components/TicketForm";
import TicketCard from "./components/TicketCard";
import TicketModal from "./components/TicketModal";
import Notification from "./components/Notification";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    Ticket: "",
    Titulo: "",
    Usuario: "",
    Prioridad: "",
    Fecha: "",
    Hora: "",
    Alarma: "",
  });
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [flashEffect, setFlashEffect] = useState({ id: null, color: null });
  const [isPaused, setIsPaused] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const previousColors = useRef({});
  const pauseStartTime = useRef(null);
  const accumulatedPauseTime = useRef(0);

  // Efecto para actualizar el color de los tickets
  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prevCards) =>
        prevCards.map((card) => {
          if (!card.fechaCreacion || card.isPaused) return card;

          const now = new Date();
          const creationTime = new Date(card.fechaCreacion);
          const adjustedCreationTime = new Date(
            creationTime.getTime() + (card.accumulatedPauseTime || 0)
          );
          const secondsElapsed = Math.floor(
            (now - adjustedCreationTime) / 1000
          );

          let ticketColor = "blue";
          if (secondsElapsed >= 300) {
            ticketColor = "red";
          } else if (secondsElapsed >= 180) {
            ticketColor = "orange";
          } else if (secondsElapsed >= 60) {
            ticketColor = "green";
          }

          // Detectar cambio de color
          const previousColor = previousColors.current[card.id];
          if (previousColor && previousColor !== ticketColor) {
            setFlashEffect({ id: card.id, color: ticketColor });
            setTimeout(() => setFlashEffect({ id: null, color: null }), 3000);

            // Mostrar notificación
            showNotification(card.Ticket, ticketColor, secondsElapsed);
          }

          previousColors.current[card.id] = ticketColor;

          return { ...card, ticketColor, secondsElapsed };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const showNotification = (ticketNumber, newColor, secondsElapsed) => {
    const messages = {
      blue: "Ticket en estado normal",
      green: "Ticket ha escalado a prioridad media",
      orange: "Ticket ha escalado a prioridad alta",
      red: "Ticket ha alcanzado prioridad crítica",
    };

    const notification = {
      id: Date.now() + Math.random(),
      ticket: ticketNumber,
      color: newColor,
      message: messages[newColor],
      time: formatTime(secondsElapsed),
      timestamp: new Date().toLocaleTimeString(),
    };

    setNotifications((prev) => [notification, ...prev.slice(0, 4)]);

    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id));
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.Ticket &&
      formData.Titulo &&
      formData.Usuario &&
      formData.Prioridad &&
      formData.Fecha &&
      formData.Hora &&
      formData.Alarma
    ) {
      const newCard = {
        ...formData,
        id: Date.now(),
        fechaCreacion: new Date().toISOString(),
        ticketColor: "blue",
        isPaused: false,
        accumulatedPauseTime: 0,
        secondsElapsed: 0,
        escalaciones: [],
      };
      setCards([...cards, newCard]);
      previousColors.current[newCard.id] = "blue";
      setFormData({
        Ticket: "",
        Titulo: "",
        Usuario: "",
        Prioridad: "",
        Fecha: "",
        Hora: "",
        Alarma: "",
      });
    } else {
      alert("Por favor, completa todos los campos");
    }
  };

  const deleteCard = (id) => {
    setCards(cards.filter((card) => card.id !== id));
    delete previousColors.current[id];
  };

  const openModal = (card) => {
    setSelectedCard(card);
    setShowModal(true);
    setIsPaused(card.isPaused || false);
    pauseStartTime.current = card.isPaused ? new Date() : null;
    accumulatedPauseTime.current = card.accumulatedPauseTime || 0;
  };

  const closeModal = () => {
    if (selectedCard) {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === selectedCard.id
            ? {
                ...card,
                isPaused,
                accumulatedPauseTime: accumulatedPauseTime.current,
              }
            : card
        )
      );
    }

    setShowModal(false);
    setSelectedCard(null);
    setIsPaused(false);
    pauseStartTime.current = null;
    accumulatedPauseTime.current = 0;
  };

  const handleCerrarTicket = () => {
    if (selectedCard) {
      deleteCard(selectedCard.id);
      closeModal();
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleEscalar = () => {
    if (!selectedCard) return;

    const tiempoTranscurrido = getTimeSinceCreation(selectedCard.fechaCreacion);
    const nuevaEscalacion = {
      id: Date.now(),
      mensaje: "Se realizó escala",
      tiempo: formatTime(tiempoTranscurrido),
      timestamp: new Date().toLocaleTimeString(),
    };

    setCards((prevCards) =>
      prevCards.map((card) =>
        card.id === selectedCard.id
          ? {
              ...card,
              escalaciones: [nuevaEscalacion, ...(card.escalaciones || [])],
            }
          : card
      )
    );

    setSelectedCard((prev) => ({
      ...prev,
      escalaciones: [nuevaEscalacion, ...(prev.escalaciones || [])],
    }));
  };

  const handlePauseResume = () => {
    if (isPaused) {
      if (pauseStartTime.current) {
        const pauseDuration = new Date() - pauseStartTime.current;
        accumulatedPauseTime.current += pauseDuration;
        pauseStartTime.current = null;
      }
      setIsPaused(false);
    } else {
      pauseStartTime.current = new Date();
      setIsPaused(true);
    }
  };

  const getTimeSinceCreation = (fechaCreacion) => {
    if (!fechaCreacion) return 0;
    const now = new Date();
    const creationTime = new Date(fechaCreacion);

    if (isPaused && pauseStartTime.current) {
      return Math.floor(
        (pauseStartTime.current - creationTime - accumulatedPauseTime.current) /
          1000
      );
    }

    const adjustedCreationTime = new Date(
      creationTime.getTime() + accumulatedPauseTime.current
    );
    return Math.floor((now - adjustedCreationTime) / 1000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      {/* Notificaciones */}
      <div className="fixed top-4 right-4 z-50 space-y-2 w-80">
        {notifications.map((notification, index) => (
          <Notification
            key={notification.id}
            notification={notification}
            index={index}
            onRemove={removeNotification}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Sistema de Alarmas
        </h1>

        {/* Formulario */}
        <TicketForm
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />

        {/* Lista de Tickets */}
        {cards.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Alarmas Creadas
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
              {cards.map((card) => (
                <TicketCard
                  key={card.id}
                  card={card}
                  flashEffect={flashEffect}
                  onOpenModal={openModal}
                />
              ))}
            </div>
          </div>
        )}

        {cards.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay tickets creados aún</p>
            <p className="text-gray-400 text-sm mt-2">
              Completa el formulario y haz clic en "Crear Ticket"
            </p>
          </div>
        )}

        {/* Modal */}
        {showModal && selectedCard && (
          <TicketModal
            selectedCard={selectedCard}
            isPaused={isPaused}
            flashEffect={flashEffect}
            onClose={closeModal}
            onEscalar={handleEscalar}
            onPauseResume={handlePauseResume}
            onCerrarTicket={handleCerrarTicket}
            getTimeSinceCreation={getTimeSinceCreation}
            formatTime={formatTime}
          />
        )}
      </div>
    </div>
  );
}

export default App;
