import { useState } from 'react'
import ListaCubiculos from './components/ListaCubiculos'
import FormularioReserva from './components/FormularioReserva'
import { db } from './firebase/config'
import './App.css'

export default function App() {
  const [cubiculo, setCubiculo] = useState(null)
  return <>
    <header><a href="#inicio">▤ Biblioteca universitaria</a><span>SanchezUribe · Programación web</span></header>
    <main id="inicio">
      <section className="hero"><small>TU ESPACIO PARA CONCENTRARTE</small><h1>Las grandes ideas<br />necesitan su espacio.</h1><p>Encuentra un cubículo individual o grupal y reserva tu próxima sesión de estudio en la biblioteca.</p><div className="steps">01. Elige tu espacio · 02. Completa tu reserva · 03. Prepárate para estudiar</div></section>
      {!db && <p className="notice">Conexión pendiente: configura Firebase en .env.local y reinicia el servidor para consultar y reservar espacios.</p>}
      <div className="workspace"><section><small>EXPLORA LA BIBLIOTECA</small><h2>Elige tu cubículo</h2><ListaCubiculos seleccionado={cubiculo} onSeleccionar={setCubiculo} /></section><FormularioReserva key={cubiculo?.id ?? 'vacio'} cubiculo={cubiculo} /></div>
    </main><footer>Biblioteca universitaria · Proyecto académico SanchezUribe</footer>
  </>
}
