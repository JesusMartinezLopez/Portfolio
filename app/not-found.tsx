import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="contenido" className="wrap not-found" tabIndex={-1}>
      <p className="eyebrow"><span aria-hidden="true" /> Error 404</p>
      <h1>Página no encontrada.</h1>
      <p>La dirección solicitada no está disponible.</p>
      <Link href="/" className="button button-primary"><ArrowLeft size={17} aria-hidden="true" /> Volver al inicio</Link>
    </main>
  );
}
