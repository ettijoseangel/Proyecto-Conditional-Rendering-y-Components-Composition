import React, { useState, useEffect } from "react";
import InputNumber from "./InputNumber";
import Message from "./Message";
import RestartButton from "./RestartButton";

// Funcion auxiliar para generar el numero
const generateRandomNumber = () => Math.floor(Math.random() * 100) + 1;

function Game() {
  const [targetNumber, setTargetNumber] = useState(generateRandomNumber());
  const [message, setMessage] = useState({ text: "", type: "" });
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const handleGuess = (userGuess) => {
    setAttempts((prev) => prev + 1);

    if (userGuess === targetNumber) {
      setMessage({
        text: `¡Correcto! El número era ${targetNumber}.`,
        type: "success",
      });
      setIsGameOver(true);
    } else if (userGuess < targetNumber) {
      setMessage({ text: "El número es mayor ⬆️", type: "hint" });
    } else {
      setMessage({ text: "El número es menor ⬇️", type: "hint" });
    }
  };

  const handleRestart = () => {
    setTargetNumber(generateRandomNumber());
    setMessage({ text: "", type: "" });
    setAttempts(0);
    setIsGameOver(false);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "2rem auto",
        padding: "2rem",
        border: "1px solid #333",
        borderRadius: "12px",
        textAlign: "center",
        fontFamily: "system-ui",
      }}
    >
      <h2>🎯 Adivina el Número</h2>
      <p>He pensado en un número del 1 al 100.</p>

      <p style={{ fontSize: "0.9rem", color: "#666" }}>
        Intentos: <strong>{attempts}</strong>
      </p>

      <InputNumber onGuess={handleGuess} disabled={isGameOver} />

      <Message text={message.text} type={message.type} />

      {isGameOver && <RestartButton onRestart={handleRestart} />}
    </div>
  );
}

export default Game;
