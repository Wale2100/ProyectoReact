import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { NavBar }  from './navbar'
import { AuthProvider } from './contexts/AuthContext.jsx'

import {Home} from './paginas/Home'
import { SobreNosotros } from './paginas/SobreNosotros'
import { Articulo } from './paginas/Articulo'
import { ListaDeArticulos } from './paginas/ListaDeArticulos'
import { CrearUsuario } from './paginas/CrearUsuario'
import { Login } from './paginas/Login'
import { PaginaNoEncontrada } from './paginas/PaginaNoEncontrada'

import './App.css'


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <NavBar />
            <div id='body'>
              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/crear-usuario' element={<CrearUsuario />} />
                <Route path='/login' element={<Login />} />
                <Route path='/sobre-nosotros' element={<SobreNosotros />} />
                <Route path='/articulos' element={<ListaDeArticulos />} />
                <Route path='/articulo/:id' element={<Articulo />} />
                <Route path='*' element={<PaginaNoEncontrada />} />
              </Routes>
            </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
