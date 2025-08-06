import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from './hooks/useAuth.js';
import './css/navbar.css';

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Enlaces de navegación principales
  const navigationLinks = [
    { path: '/', label: 'Inicio', icon: '🏠' },
    { path: '/sobre-nosotros', label: 'Sobre Nosotros', icon: 'ℹ️' },
    { path: '/articulos', label: 'Artículos', icon: '📚' },
  ];
  // Función para cerrar sesión
  const handleLogout = async () => {
    try {
      await logout();
      console.log('Sesión cerrada exitosamente');
      navigate('/');
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  // Función para alternar menú móvil
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Función para cerrar menú al hacer click en un enlace
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="nav-container">
        {/* Logo/Brand */}
        <div className="nav-logo">
          <Link to="/" className="logo" onClick={closeMenu}>
            📰 MiBlog
          </Link>
        </div>

        {/* Botón hamburguesa para móvil */}
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          aria-label="Abrir menú de navegación"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menú principal */}
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} role="menubar">
          
          {/* Enlaces principales */}
          {navigationLinks.map(link => (
            <li key={link.path} role="none">
              <Link 
                className={`menu ${location.pathname === link.path ? 'active' : ''}`}
                to={link.path}
                role="menuitem"
                aria-current={location.pathname === link.path ? 'page' : undefined}
                onClick={closeMenu}
              >
                <span className="menu-icon">{link.icon}</span>
                <span className="menu-text">{link.label}</span>
              </Link>
            </li>
          ))}

          {/* Separador visual */}
          <li className="nav-divider" role="none"></li>          {/* Menú de autenticación */}
          {currentUser ? (
            // Usuario logueado - Mostrar info de usuario y botón de logout directo
            <>
              <li className="user-info" role="none">
                <span className="user-display">
                  <span className="user-icon">👤</span>
                  <span className="user-name">{currentUser.email?.split('@')[0] || 'Usuario'}</span>
                </span>
              </li>
              <li role="none">
                <button 
                  onClick={handleLogout}
                  className="menu logout-btn"
                  role="menuitem"
                >
                  <span className="menu-icon">🚪</span>
                  <span className="menu-text">Cerrar Sesión</span>
                </button>
              </li>
            </>
          ) : (
            // Usuario no logueado - Mostrar enlaces de auth
            <>
              <li role="none">
                <Link 
                  className={`menu auth-link ${location.pathname === '/crear-usuario' ? 'active' : ''}`}
                  to="/crear-usuario"
                  role="menuitem"
                  aria-current={location.pathname === '/crear-usuario' ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className="menu-icon">✏️</span>
                  <span className="menu-text">Crear Usuario</span>
                </Link>
              </li>
              <li role="none">
                <Link 
                  className={`menu auth-link primary ${location.pathname === '/login' ? 'active' : ''}`}
                  to="/login"
                  role="menuitem"
                  aria-current={location.pathname === '/login' ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className="menu-icon">🔑</span>
                  <span className="menu-text">Iniciar Sesión</span>
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Overlay para cerrar menú en móvil */}
        {isMenuOpen && (
          <div 
            className="menu-overlay" 
            onClick={closeMenu}
            aria-hidden="true"
          ></div>
        )}
      </div>
    </nav>
  );
}
export default NavBar;
