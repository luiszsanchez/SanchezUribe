import { useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase/config'

const franjas = ['08:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '12:00 PM - 02:00 PM', '02:00 PM - 04:00 PM', '04:00 PM - 06:00 PM']

export default function FormularioReserva({ cubiculo }) {
  const [nombreEstudiante, setNombre] = useState('')
  const [franjaHoraria, setFranja] = useState('')
  const [motivo, setMotivo] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  async function registrarReserva(event) {
    event.preventDefault()
    if (!db || !cubiculo || guardando) return
    if (!nombreEstudiante.trim() || !motivo.trim() || !franjas.includes(franjaHoraria)) {
      setMensaje({ tipo: 'error', texto: 'Completa todos los campos con información válida.' })
      return
    }
    setGuardando(true)
    setMensaje(null)
    try {
      // Crea un documento en la colección 2 con los campos de la consigna.
      await addDoc(collection(db, 'reservas_biblioteca'), {
        cubiculoNumero: cubiculo.numero,
        nombreEstudiante: nombreEstudiante.trim(),
        franjaHoraria,
        motivo: motivo.trim(),
      })
      setMensaje({ tipo: 'success', texto: `Reserva registrada: ${cubiculo.numero}, ${franjaHoraria}.` })
      setNombre('')
      setFranja('')
      setMotivo('')
    } catch (err) {
      console.error('Registro de reserva:', err.code)
      setMensaje({ tipo: 'error', texto: 'No se pudo guardar la reserva. Revisa la conexión y los permisos de Firestore e inténtalo nuevamente.' })
    } finally {
      setGuardando(false)
    }
  }

  return <aside className="form-panel"><small>UN PASO MÁS</small><h2>Tu próxima sesión</h2><p>Completa tus datos para registrar la reserva.</p><div className="chosen"><small>ESPACIO ELEGIDO</small><strong>{cubiculo?.numero ?? 'Selecciona un cubículo'}</strong>{cubiculo && <span>{cubiculo.piso} · {cubiculo.capacidad} {cubiculo.capacidad === 1 ? 'persona' : 'personas'}</span>}</div><form onSubmit={registrarReserva}><fieldset disabled={!cubiculo || !db || guardando}><label htmlFor="nombre">Nombre del estudiante</label><input id="nombre" autoComplete="name" value={nombreEstudiante} onChange={e => setNombre(e.target.value)} placeholder="Tu nombre completo" maxLength={100} required /><label htmlFor="franja">Franja horaria</label><select id="franja" value={franjaHoraria} onChange={e => setFranja(e.target.value)} required><option value="">Selecciona un horario</option>{franjas.map(f => <option key={f}>{f}</option>)}</select><label htmlFor="motivo">Motivo de la reserva</label><textarea id="motivo" rows={3} value={motivo} onChange={e => setMotivo(e.target.value)} placeholder="Ej. Repaso para el parcial de cálculo" maxLength={500} required /><button className="submit" type="submit">{guardando ? 'Registrando…' : 'Confirmar reserva →'}</button></fieldset>{mensaje && <p className={mensaje.tipo} role={mensaje.tipo === 'error' ? 'alert' : 'status'}>{mensaje.texto}</p>}</form><p className="note">El registro académico no comprueba cruces entre reservas.</p></aside>
}

