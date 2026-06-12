"use server"

import { insertarTarea } from "@/lib/tareas"
import { revalidatePath } from "next/cache"

export async function crearTarea(formData: FormData) {
  const titulo = formData.get("titulo")
  const descripcion = formData.get("descripcion")

  if (typeof titulo !== "string" || typeof descripcion !== "string") return
  if (titulo.trim() === "" || descripcion.trim() === "") return

  await insertarTarea(titulo, descripcion)

  revalidatePath("/gestor-tareas")
}