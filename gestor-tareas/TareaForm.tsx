import { crearTarea } from "./actions"

export function TareaForm() {
  return (
    <form action={crearTarea}>
      <input name="titulo" />
      <textarea name="descripcion" />
      <button>Guardar</button>
    </form>
  )
}