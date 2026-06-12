"use client"

import { useState } from "react"

export default function Home() {
  const [texto, setTexto] = useState("")
  const [tareas, setTareas] = useState<string[]>([])

  function añadirTarea() {
    if (texto.trim() === "") return

    setTareas([...tareas, texto.trim()])
    setTexto("")
  }

  return (
    <main>
      <h1>Gestor tareas (memoria)</h1>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={añadirTarea}>
        Añadir
      </button>

      <ul>
        {tareas.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </main>
  )
}