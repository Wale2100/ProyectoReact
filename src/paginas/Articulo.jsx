import React from 'react'
import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

import { PaginaNoEncontrada } from './PaginaNoEncontrada'
import { IncertarComentario } from './incertar-comentario'
import { useLoggedUser } from './hooks/loggedUser'
import { config } from '../config/environment'
import '../css/articulo.css'

export const Articulo = () => {
  // Estados para manejar datos del artículo
  const [articuloInfo, setArticuloInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [votando, setVotando] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  
  // Estados para controlar acciones del usuario
  const [yaVoto, setYaVoto] = useState(false);
  const [yaComento, setYaComento] = useState(false);
  const [verificandoEstado, setVerificandoEstado] = useState(false);
    // Hook de Firebase para manejar autenticación
  const { user } = useLoggedUser();
  
  const { id } = useParams();

  // Función helper para obtener headers de autenticación
  const getAuthHeaders = useCallback(async () => {
    if (!user) return {};
    
    try {
      const token = await user.getIdToken();
      return {
        'authtoken': token
      };
    } catch (error) {
      console.error('Error obteniendo token:', error);
      return {};
    }
  }, [user]);

  // Cargar información del artículo y verificar estado del usuario
  useEffect(() => {
    const cargarArticulo = async () => {
      try {
        setLoading(true);          const response = await axios.get(`${config.apiUrl}/api/articulo/${id}`);
        
        //console.log('📊 Datos del artículo:', response.data);
        //console.log('📝 Comentarios:', response.data.articulo.comentarios);
        
        setArticuloInfo(response.data.articulo);
        
      } catch (err) {
        if (err.response?.status === 404) {
          setArticuloInfo(null);
        } else {
          setError('Error al cargar desde MongoDB');
        }
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      cargarArticulo();
    }
  }, [id]);

  // Verificar estado del usuario (si ya votó o comentó)
  useEffect(() => {
    const verificarEstadoUsuario = async () => {
      if (!user || !id) return;
        try {
        setVerificandoEstado(true);
        const headers = await getAuthHeaders();
        const response = await axios.get(`${config.apiUrl}/api/articulo/${id}/estado-usuario/${user.uid}`, { headers });
        
        console.log('🔍 Estado del usuario:', response.data);
        
        setYaVoto(response.data.yaVoto);
        setYaComento(response.data.yaComento);
        
      } catch (err) {
        console.error('Error verificando estado del usuario:', err);
      } finally {
        setVerificandoEstado(false);
      }
    };
      verificarEstadoUsuario();
  }, [user, id, getAuthHeaders]);
  // Función para votar usando tu endpoint específico
  const votar = async () => {
    if (!user) {
      setError('Debes iniciar sesión para votar');
      return;
    }

    if (yaVoto) {
      setError('Ya has votado en este artículo');
      return;
    }    try {
      setVotando(true);
      
      const headers = await getAuthHeaders();
      
      // Usar tu endpoint exacto: PUT /api/votar/:nombre/masuno con userId
      const responseVoto = await axios.put(`${config.apiUrl}/api/votar/${id}/masuno`, {
        userId: user.uid
      }, { headers });
      
      console.log('Voto registrado:', responseVoto.data);
      
      // Actualizar estado local
      setYaVoto(true);
        // Recargar información actualizada
      const responseInfo = await axios.get(`${config.apiUrl}/api/articulo/${id}`);
      setArticuloInfo(responseInfo.data.articulo);
      
    } catch (err) {
      if (err.response?.status === 409) {
        setError('Ya has votado en este artículo');
        setYaVoto(true);
      } else {
        setError('Error al votar');
      }
      console.error('Error votando:', err);    } finally {
      setVotando(false);
    }
  };  // ✅ Función para manejar comentario agregado
  const onComentarioAdded = async () => {
    try {
      // Recargar info del artículo para actualizar comentarios y contador
      const response = await axios.get(`${config.apiUrl}/api/articulo/${id}`);
      setArticuloInfo(response.data.articulo);
      
      // Actualizar estado local - el usuario ya comentó
      setYaComento(true);
      
      // Ocultar formulario después de agregar comentario
      setMostrarFormulario(false);
      
    } catch (err) {
      console.error('Error recargando después de comentario:', err);
    }
  };  // ✅ Función para mostrar/ocultar formulario
  const toggleFormulario = () => {
    if (yaComento) {
      setError('Ya has comentado en este artículo');
      return;
    }
    setMostrarFormulario(!mostrarFormulario);
  };

  // Estados de carga
  if (loading) {
    return (
      <div className="articulo-container">
        <div className="loading">🔄 Cargando desde tu MongoDB...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="articulo-container">
        <div className="error">❌ {error}</div>
      </div>
    );
  }

  if (!articuloInfo) {
    return <PaginaNoEncontrada />;
  }

  return (
    <div className="articulo-container">
      {/* Header con datos exactos de tu API */}
      <div className="articulo-header">
        <h1 className="articulo-titulo">📄 {articuloInfo.titulo || articuloInfo.nombre}</h1>        {user ? (
          <button 
            onClick={votar}
            className={`btn-votar ${yaVoto ? 'ya-votado' : ''}`}
            disabled={votando || yaVoto || verificandoEstado}
          >
            {verificandoEstado ? '🔍 Verificando...' :
             votando ? '⏳ Votando...' : 
             yaVoto ? '✅ Te gustó' : '👍 Me gusta (+1)'}
          </button>
        ) : (
          <p className="articulo-login-required">🔒 Debes iniciar sesión para comentar o dar me gusta</p>
        )}
        <div className="articulo-meta">          <span className="articulo-id-badge">
            ⭐ {articuloInfo.voto} Me gusta
          </span>          <span className="articulo-nombre-badge">
            💬 {articuloInfo.comentarios ? articuloInfo.comentarios.length : 0} comentarios
          </span>
        </div>
      </div>

      {/* Imagen principal del artículo */}
      {articuloInfo.img && (
        <div className="articulo-imagen-container">
          <img 
            src={articuloInfo.img} 
            alt={articuloInfo.titulo || articuloInfo.nombre}
            className="articulo-imagen-principal"
            onError={(e) => {
              e.target.style.display = 'none';
              console.log('Error cargando imagen:', articuloInfo.img);
            }}
          />
        </div>
      )}

      {/* Contenido del artículo */}
      {articuloInfo.contenido && (
        <div className="articulo-contenido">
          <h3>📖 Contenido del Artículo</h3>
          <p>{articuloInfo.contenido}</p>
        </div>
      )}
      
      {/* Estadísticas usando tu estructura de respuesta */}
      <div className="articulo-stats">
        <div className="stat-card">
          <h3>📊 Información del Artículo</h3>
          <p><strong>Nombre:</strong> {articuloInfo.nombre}</p>
          <p><strong>Título:</strong> {articuloInfo.titulo}</p>
          <p><strong>Total de me gusta:</strong> {articuloInfo.voto}</p>
          <p><strong>Total de comentarios:</strong> {articuloInfo.totalComentarios}</p>
          
          {articuloInfo.ultimaActualizacion && (
            <p><strong>Última actualización:</strong><br />
              {new Date(articuloInfo.ultimaActualizacion).toLocaleString('es-ES')}
            </p>
          )}
          
          {articuloInfo.fechaCreacion && (
            <p><strong>Fecha de creación:</strong><br />
              {new Date(articuloInfo.fechaCreacion).toLocaleString('es-ES')}
            </p>
          )}        </div>
      </div>      {/* Botones de acción usando tus endpoints */}
      {user ? (
        <div className="articulo-acciones">
          <button 
            onClick={votar}
            className={`btn-votar ${yaVoto ? 'ya-votado' : ''}`}
            disabled={votando || yaVoto || verificandoEstado}
          >
            {verificandoEstado ? '🔍 Verificando...' :
             votando ? '⏳ Votando...' : 
             yaVoto ? '✅ Te gustó' : '👍 Me gusta (+1)'}
          </button>
          <button 
            onClick={toggleFormulario}
            className={`btn-comentarios ${yaComento ? 'ya-comentado' : ''}`}
            disabled={yaComento || verificandoEstado}
          >
            {verificandoEstado ? '🔍 Verificando...' :
             yaComento ? '✅ Ya comentaste' :
             mostrarFormulario ? '❌ Cancelar' : '💬 Agregar Comentario'}
          </button>
        </div>
      ) : (
        <div className="articulo-acciones">
          <p className="articulo-login-required">🔒 Debes iniciar sesión para añadir comentario o dar me gusta</p>
          <Link to="/login" className="btn-login">
            🔑 Iniciar Sesión          </Link>
        </div>
      )}

      {/* ✅ Formulario de comentarios (condicionalmente visible) */}      {mostrarFormulario && (
        <IncertarComentario onComentarioAdded={onComentarioAdded} />
      )}      {/* Mostrar comentarios del artículo */}
      {articuloInfo.comentarios && articuloInfo.comentarios.length > 0 && (
        <div className="articulo-comentarios-incluidos">
          <h3>💬 Comentarios ({articuloInfo.comentarios.length})</h3>
          <div className="comentarios-lista">
            {articuloInfo.comentarios
              .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
              .map((comentario) => (
              <div key={comentario.id} className="comentario-card">
                <div className="comentario-header">
                  <strong className="comentario-autor">👤 {comentario.autor}</strong>
                  <small className="comentario-fecha">
                    📅 {new Date(comentario.fecha).toLocaleString('es-ES')}
                  </small>
                </div>
                <p className="comentario-texto">💭 {comentario.texto}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Navegación */}
      <div className="articulo-navegacion">
        <Link to="/articulos" className="btn-volver">
          ← Volver a Artículos
        </Link>
      </div>
    </div>
  )
}

export default Articulo