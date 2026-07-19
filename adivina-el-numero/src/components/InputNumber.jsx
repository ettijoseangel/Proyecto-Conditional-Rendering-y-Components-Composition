import React, { useState } from "react";

function InputNumber({ onGuess, disabled }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Pasamos el numero al componente padre (Game)
    onGuess(parseInt(inputValue, 10));
    setInputValue(""); //Limpiamos el input despues de enviar
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}
    >
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={disabled}
        placeholder="Ingresa un número (1-100)"
        min="1"
        max="100"
        style={{
          padding: "0.5rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
          flex: 1,
        }}
      />
      <button
        type="submit"
        disabled={disabled}
        style={{
          padding: "0.5rem 1rem",
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        Adivinar
      </button>
    </form>
  );
}

export default InputNumber;