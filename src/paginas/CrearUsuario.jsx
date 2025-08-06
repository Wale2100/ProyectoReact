import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'; // para crear usuarios

import '../css/login.css';

export const CrearUsuario = () => {
    const [email, setEmail] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [confirmarContrasena, setConfirmarContrasena] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // ✅ Función única para manejar el registro
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (contrasena !== confirmarContrasena) {
            setError('Las contraseñas no coinciden.');
            setLoading(false);
            return;
        }        const auth = getAuth();
        try {
            await createUserWithEmailAndPassword(auth, email, contrasena);
            console.log('Registro exitoso');
            navigate('/'); // Redirigir al inicio
        } catch (err) {
            console.error('Error al registrar:', err);
            
            // ✅ Mensajes de error específicos para registro
            switch (err.code) {
                case 'auth/email-already-in-use':
                    setError('Este correo electrónico ya está registrado.');
                    break;
                case 'auth/weak-password':
                    setError('La contraseña es muy débil. Debe tener al menos 6 caracteres.');
                    break;
                case 'auth/invalid-email':
                    setError('Correo electrónico inválido.');
                    break;
                default:
                    setError('Error al registrar. Inténtalo de nuevo.');
            }
        } finally {
            setLoading(false);
        }
    };
    // ✅ Validación del formulario
    const isFormValid = email.trim() !== '' && contrasena.length >= 6 && contrasena === confirmarContrasena;

    // ✅ Renderizado único y claro
    return (
        <div className="login-container">
            <h2>Crear Usuario</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Correo Electrónico:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="confirmarContrasena">Confirmar Contraseña:</label>
                    <input
                        type="password"
                        id="confirmarContrasena"
                        value={confirmarContrasena}
                        onChange={(e) => setConfirmarContrasena(e.target.value)}
                        required
                    />
                </div>
                {error && <p className="error">{error}</p>}
                <button type="submit" disabled={!isFormValid || loading} className='login-button'>
                    {loading ? 'Cargando...' : 'Crear Usuario'}
                </button>

            </form>
            <p>¿Ya tienes una cuenta? 
              <Link to="/login">Inicia sesión</Link>
              </p>
            <p>
              <Link to="/">Volver al inicio</Link>
              </p>
            <p>
              <Link to="/recuperar-password" className="link">¿Olvidaste tu contraseña?</Link>
              </p>
        </div>
    );
}
export default CrearUsuario;