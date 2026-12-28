import { notFound } from "next/navigation";

// Lleva cualquier ruta desconocida a la página 404 del sitio.
export default function UnknownPage() {
  notFound();
}
