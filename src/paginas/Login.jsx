import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';


export const Login = () => {
    const [email, setEmail] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const { login, loginWithGoogle, currentUser } = useAuth();

    const navigate = useNavigate();

    // Si ya está logueado, redirigir
    React.useEffect(() => {
        if (currentUser) {
            navigate('/');
        }
    }, [currentUser, navigate]);    // ✅ Función única para manejar el login
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await login(email, contrasena);
            console.log('Inicio de sesión exitoso');
            navigate('/'); // Redirigir al inicio
        } catch (err) {
            console.error('Error al iniciar sesión:', err);
            
            // ✅ Mensajes de error específicos
            switch (err.code) {
                case 'auth/user-not-found':
                    setError('No existe una cuenta con este correo electrónico.');
                    break;
                case 'auth/wrong-password':
                    setError('Contraseña incorrecta.');
                    break;
                case 'auth/invalid-email':
                    setError('Correo electrónico inválido.');
                    break;
                case 'auth/user-disabled':
                    setError('Esta cuenta ha sido deshabilitada.');
                    break;
                case 'auth/too-many-requests':
                    setError('Demasiados intentos fallidos. Intenta más tarde.');
                    break;
                default:
                    setError('Error al iniciar sesión. Inténtalo de nuevo.');
            }
        } finally {
            setLoading(false);
        }
    };

    // Función para login con Google
    const handleGoogleLogin = async () => {
        setLoading(true);
        setError(null);

        try {
            await loginWithGoogle();
            console.log('Inicio de sesión con Google exitoso');
            navigate('/');
        } catch (err) {
            console.error('Error al iniciar sesión con Google:', err);
            setError('Error al iniciar sesión con Google.');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Validación del formulario
    const isFormValid = email.trim() !== '' && contrasena.length >= 6;

    // ✅ Renderizado único y claro
    return (
        <div className="login-container">
            <h1>Iniciar Sesión</h1>
            
            {/* ✅ Mostrar error sin ocultar el formulario */}
            {error && (
                <div className="error-message" role="alert">
                    ❌ {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Correo Electrónico:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ejemplo@correo.com"
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="contrasena">Contraseña:</label>
                    <input
                        type="password"
                        id="contrasena"
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        placeholder="Tu contraseña"
                        disabled={loading}
                        minLength={6}
                        required
                    />
                </div>

                <button type="submit" disabled={loading || !isFormValid}
                    className={`login-button ${loading ? 'loading' : ''}`}
                >
                    {loading ? (
                        <>
                            <span className="spinner">⏳</span>
                            Iniciando sesión...
                        </>
                    ) : (
                        'Iniciar Sesión'
                    )}                </button>
            </form>

            {/* Separador */}
            <div style={{ textAlign: 'center', margin: '1rem 0', color: '#666' }}>
                ────── O ──────
            </div>

            {/* Botón de Google */}
            <button 
                onClick={handleGoogleLogin}
                disabled={loading}
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: '#db4437',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.6 : 1,
                    marginBottom: '1rem'
                }}
            >
                {loading ? 'Procesando...' : '🔍 Iniciar sesión con Google'}
            </button>

            <div className="login-links">
                <p>¿No tienes una cuenta? {' '}
                    <Link to="/crear-usuario" className="link">Crear Usuario</Link>
                </p>
                <p>
                    <Link to="/" className="link">Volver al Inicio</Link>
                </p>
                <p>
                    <Link to="/recuperar-password" className="link">¿Olvidaste tu contraseña?</Link>
                </p>
            </div>

            {/* ✅ Loading overlay para mejor UX */}
            {loading && <div className="loading-overlay">Cargando...</div>}
        </div>
    );
};