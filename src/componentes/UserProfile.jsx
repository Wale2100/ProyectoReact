// src/componentes/UserProfile.jsx
import React from 'react';
import { useAuth } from '../hooks/useAuth.js';

export default function UserProfile() {
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      alert('Sesión cerrada correctamente');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div style={{ 
      padding: '1rem', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '4px', 
      marginBottom: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <p style={{ margin: 0, fontWeight: 'bold' }}>
          Bienvenido, {currentUser.displayName || currentUser.email}
        </p>
        {currentUser.photoURL && (
          <img 
            src={currentUser.photoURL} 
            alt="Foto de perfil" 
            style={{ width: '30px', height: '30px', borderRadius: '50%', marginLeft: '0.5rem' }}
          />
        )}
      </div>
      <button
        onClick={handleLogout}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
}
