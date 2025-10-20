import React from 'react';
import { useNavigate } from 'react-router-dom';

export function Error404() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f0f4f8, #d9e2ec)',
        color: '#334e68',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <h1 style={{ fontSize: '6rem', margin: 0 }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Página no encontrada</h2>
      <p style={{ fontSize: '1.1rem', marginBottom: '30px', color: '#627d98' }}>
        Lo sentimos, la página que buscas no existe o fue movida.
      </p>
      <button
        onClick={() => navigate('/')}
        style={{
          backgroundColor: '#334e68',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '6px',
          fontSize: '1rem',
          cursor: 'pointer',
          transition: '0.3s',
        }}
        onMouseOver={e => (e.target.style.backgroundColor = '#243b53')}
        onMouseOut={e => (e.target.style.backgroundColor = '#334e68')}
      >
        Volver al inicio
      </button>
    </div>
  );
}
