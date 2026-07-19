import React from "react";

function RestartButton({ onRestart }) {
  return (
    <button
      onClick={onRestart}
      style={{
        marginTop: "1.5rem",
        padding: "0.5rem 1rem",
        backgroundColor: "#4f46e5",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      🔄 Reiniciar Juego
    </button>
  );
}

export default RestartButton;
