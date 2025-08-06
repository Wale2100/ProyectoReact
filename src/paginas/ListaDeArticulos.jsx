import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

import '../css/articulos.css'

export const ListaDeArticulos = () => {
  const [articulos, setArticulos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Carga artículos desde MongoDB
  useEffect(() => {
    const cargarArticulos = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8001/api/votos');
        setArticulos(response.data.datos);
      } catch (err) {
        setError('Error al cargar artículos desde MongoDB');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };
    
    cargarArticulos();
  }, []);

  if (loading) {
    return (
      <div className="articulos-container">
        <h1>🔄 Cargando artículos desde MongoDB...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="articulos-container">
        <h1>❌ {error}</h1>
      </div>
    );
  }

  return (
    <div className="articulos-container">
      <h1>Artículos Disponibles (desde MongoDB)</h1>
      <div className="articulos-grid">
        {articulos.map((articulo) => (
          <div key={articulo._id} className="articulo-card">
            <h1>{articulo.nombre}</h1>
            <h2>{articulo.titulo}</h2>
            <img src={articulo.img} alt={articulo.nombre} className="articulo-imagen" />
            <p className="articulo-preview">{articulo.contenido?.substring(0,20)}...</p>
            <div className="articulo-stats">
              <span>⭐ {articulo.voto} Me gusta</span>
              <span>💬 {articulo.comentario?.length || 0} comentarios</span>
            </div>
            <Link to={`/articulo/${articulo.nombre}`}>
              <button className="leer-mas-btn">Leer más</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListaDeArticulos