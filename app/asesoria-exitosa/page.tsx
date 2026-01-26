'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import { CheckCircleIcon } from '@heroicons/react/24/outline'

function AsesoriaExitosaContent() {
  const searchParams = useSearchParams()
  const fecha = searchParams.get('fecha')
  const hora = searchParams.get('hora')

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">¡Asesoría agendada exitosamente!</h1>
          <p className="text-xl text-red-50">
            Tu pago ha sido procesado correctamente
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <CheckCircleIcon className="w-20 h-20 text-green-600 mx-auto mb-6" />
            <h2 className="heading-2 mb-4">¡Gracias por tu compra!</h2>
            <p className="text-body mb-6">
              Tu asesoría ha sido agendada y tu pago ha sido procesado exitosamente. 
              Recibirás un correo electrónico con los detalles de la videollamada en breve.
            </p>
            {(fecha || hora) && (
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                {fecha && (
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Fecha:</strong> {new Date(fecha).toLocaleDateString('es-MX', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                )}
                {hora && (
                  <p className="text-sm text-gray-600">
                    <strong>Hora:</strong> {hora}
                  </p>
                )}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/agendar-asesoria" className="btn-primary">
                Agendar otra asesoría
              </Link>
              <Link href="/" className="btn-secondary">
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function AsesoriaExitosa() {
  return (
    <Suspense fallback={
      <div className="section-container text-center">
        <p className="text-body">Cargando...</p>
      </div>
    }>
      <AsesoriaExitosaContent />
    </Suspense>
  )
}

