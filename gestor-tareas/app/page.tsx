import { obtenerTareas } from "@/lib/tareas"
import { TareaForm } from "./TareaForm"

export default async function Page() {
  const tareas = await obtenerTareas()

  return (
    <main>
      <h1>Gestor tareas MySQL</h1>

      <TareaForm />

      <ul>
        {tareas.map((t: any) => (
          <li key={t.id}>
            <strong>{t.titulo}</strong>
            <p>{t.descripcion}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}