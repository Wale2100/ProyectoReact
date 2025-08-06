import React from 'react'
import { useLoggedUser } from './hooks/loggedUser'

export const PaginaNoEncontrada = () => {

  const { user, isLoading } = useLoggedUser();

  return (
    <div>
      <h1>¡Hola, {isLoading ? 'Cargando...' : user ? user.email : 'Visitante'}!</h1>
      <h2>Bienvenido a nuestra página</h2>

      <h1>404</h1>
      <h2>Página no encontrada</h2>
      <p>Lo sentimos, la página que estás buscando no existe.</p>
      <p>Por favor, verifica la URL o regresa a la página principal.</p>
      <a href="/">Volver al inicio</a>
    </div>
  )
}

export default PaginaNoEncontrada