import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function ListaCubiculos({ seleccionado, onSeleccionar }) {
  const [cubiculos, setCubiculos] = useState([])
  const [cargando, setCargando] = useState(Boolean(db))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!db) return
    let activo = true
    async function consultar() {
      try {
        // Lee los documentos precargados manualmente en la colección 1.
        const resultado = await getDocs(collection(db, 'cubiculos'))
        if (activo) setCubiculos(resultado.docs.map(doc => ({ ...doc.data(), id: doc.id })).sort((a, b) => a.numero.localeCompare(b.numero)))
      } catch (err) {
        console.error('Consulta de cubículos:', err.code)
        if (activo) setError('No se pudieron consultar los cubículos. Revisa tu conexión y las reglas de Firestore.')
      } finally {
        if (activo) setCargando(false)
      }
    }
    consultar()
    return () => { activo = false }
  }, [])

  if (cargando) return <p role="status" className="empty">Consultando cubículos…</p>
  if (error) return <p role="alert" className="error">{error}</p>
  if (!cubiculos.length) return <div className="empty"><h3>{db ? 'No hay cubículos registrados' : 'Conecta tu biblioteca'}</h3><p>{db ? 'Agrega los documentos a la colección cubiculos en Firebase.' : 'Configura Firebase y agrega los cuatro cubículos del README para comenzar.'}</p></div>
  return <div className="cards">{cubiculos.map(c => <article key={c.id} className={`card ${seleccionado?.id === c.id ? 'selected' : ''}`}><span className="badge">{c.capacidad === 1 ? 'Individual' : 'Grupal'}</span><div className="icon" aria-hidden="true">▦</div><h3>{c.numero}</h3><p>{c.piso}</p><p>Capacidad: {c.capacidad} {c.capacidad === 1 ? 'persona' : 'personas'}</p><button type="button" className="reserve" aria-pressed={seleccionado?.id === c.id} onClick={() => onSeleccionar(c)}>{seleccionado?.id === c.id ? 'Espacio seleccionado ✓' : 'Reservar espacio ↗'}</button></article>)}</div>
}
