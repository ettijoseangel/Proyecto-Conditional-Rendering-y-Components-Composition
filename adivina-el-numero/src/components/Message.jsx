import React from "react";

function Message({ text, type }) {
    if (!text) return null;

    //Renderizado condicional de estilos basada en el mensaje
    const color = type === 'success' ? '#10b981': type === 'hint' ? '3b82f6' : '#ef4444';

    return (
        <div style={{
      marginTop: '1rem',
      padding: '0.75rem',
      borderRadius: '6px',
      backgroundColor: `${color}20`, // Fondo con opacidad
      color: color,
      fontWeight: 'bold',
      border: `1px solid ${color}`
        }}>
            {text}
        </div>
    );

}

export default Message;