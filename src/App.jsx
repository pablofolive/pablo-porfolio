import './App.css'
import {BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Home</h1>

      <p>Bem-vindo ao meu portfólio.</p>

      <Link to="/sobre">
        <button>Ir para Sobre</button>
      </Link>
    </div>
  )
}

function Sobre() {
  return (
    <div>
      <h1>Sobre</h1>

      <p>Meu nome é Pablo Oliveira e estudo no IFRJ no curso técnico em informática.</p>

      <Link to="/projetos">
        <button>Ir para Projetos</button>
      </Link>
    </div>
  )
}

function Projetos() {
  return (
    <div>
      <h1>Projetos</h1>

      <ul>
        <li>Site em HTML,CSS e JavaScript</li>
        <li>Projeto de drone em hardware</li>
        <li>Jogo de luta em processo</li>
      </ul>

      <Link to="/">
        <button>Voltar para Home</button>
      </Link>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal',
            marginRight: '15px'
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/sobre"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal',
            marginRight: '15px'
          })}
        >
          Sobre
        </NavLink>

        <NavLink
          to="/projetos"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal'
          })}
        >
          Projetos
        </NavLink>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/projetos" element={<Projetos />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
