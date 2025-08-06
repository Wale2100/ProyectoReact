import { useState } from "react";
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useLoggedUser } from './hooks/loggedUser';

export const IncertarComentario = ({ onComentarioAdded }) => {
    const { id } = useParams(); // Obtener id de la URL
    const { user } = useLoggedUser(); // Obtener usuario de Firebase
    
    const [comentario, setComentario] = useState({
        texto: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevenir recarga de página
        
        if (!user) {
            setError("Debes estar logueado para comentar");
            return;
        }
        
        if (!comentario.texto.trim()) {
            setError("Por favor, escribe un comentario");
            return;
        }

        setLoading(true);
        setError("");        try {
            // Obtener token de Firebase
            const token = await user.getIdToken();
            const headers = {
                'authtoken': token
            };
            
            // Enviar comentario al backend usando el usuario de Firebase
            const response = await axios.post(
                `http://localhost:8001/api/votar/${id}/comentario`,
                {
                    autor: user.email || user.displayName || 'Usuario',
                    texto: comentario.texto,
                    userId: user.uid // Agregar ID único del usuario
                },
                { headers } // Enviar headers de autenticación
            );

            // Limpiar formulario después del éxito
            setComentario({
                texto: ""
            });

            // Notificar al componente padre
            if (onComentarioAdded) {
                onComentarioAdded();
            }

            console.log('Comentario agregado exitosamente:', response.data);        } catch (err) {
            console.error('Error al agregar comentario:', err);
            
            if (err.response?.status === 409) {
                setError('Ya has comentado en este artículo');
            } else {
                setError('Error al enviar el comentario. Inténtalo de nuevo.');
            }
        } finally {
            setLoading(false);
        }};

    // Si no hay usuario logueado, mostrar mensaje
    if (!user) {
        return (
            <div className="incertar-comentario">
                <p className="error-message">🔒 Debes estar logueado para comentar</p>
            </div>
        );
    }

    return (
        <div className="incertar-comentario">
            <h2>Realiza tu Comentario</h2>
            <p className="comentario-autor-info">
                📝 Comentando como: <strong>{user.email || user.displayName || 'Usuario'}</strong>
            </p>
            
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="texto">Comentario:</label>
                    <textarea
                        id="texto"
                        value={comentario.texto}
                        onChange={(e) => setComentario({ ...comentario, texto: e.target.value })}
                        disabled={loading}
                        required
                        placeholder="Escribe tu comentario aquí..."
                    ></textarea>
                </div>

                <button 
                    type="submit" 
                    className="btn-submit"
                    disabled={loading}
                >
                    {loading ? 'Enviando...' : 'Enviar Comentario'}
                </button>
            </form>
        </div>
    );
}

export default IncertarComentario;