import { abrirConexion } from "./db"

export async function obtenerTareas() {
  const conn = await abrirConexion()

  try {
    const [rows] = await conn.execute(
      "SELECT id, titulo, descripcion FROM tareas"
    )
    return rows
  } finally {
    await conn.end()
  }
}

export async function insertarTarea(titulo: string, descripcion: string) {
  const conn = await abrirConexion()

  try {
    await conn.execute(
      "INSERT INTO tareas (titulo, descripcion) VALUES (?, ?)",
      [titulo, descripcion]
    )
  } finally {
    await conn.end()
  }
}