import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="section-container text-center">
      <h1 className="heading-1 mb-4">404</h1>
      <h2 className="heading-2 mb-4">Página no encontrada</h2>
      <p className="text-body mb-8">
        Lo sentimos, la página que buscas no existe.
      </p>
      <Link href="/" className="btn-primary">
        Volver al inicio
      </Link>
    </div>
  )
}





