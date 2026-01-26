'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import { CheckCircleIcon } from '@heroicons/react/24/outline'

function PagoExitosoContent() {
  const searchParams = useSearchParams()
  const cursoId = searchParams.get('curso')

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">¡Pago exitoso!</h1>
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
              Tu pago ha sido procesado exitosamente. Recibirás un correo electrónico 
              con los detalles de acceso al curso en breve.
            </p>
            {cursoId && (
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-gray-600 mb-2">Curso adquirido:</p>
                <p className="font-semibold text-gray-900">
                  {cursoId === 'nivel-basico' && 'Nivel Básico – Contabilidad y Fiscal para Emprendedores'}
                  {cursoId === 'nivel-intermedio' && 'Nivel Intermedio – Obligaciones Fiscales Esenciales'}
                  {cursoId === 'nivel-avanzado' && 'Nivel Avanzado – Cumplimiento y Control Fiscal'}
                  {cursoId === 'especialidad-cfdi' && 'Especialidad – CFDI y Reformas Fiscales'}
                  {cursoId === 'diplomado-profesional' && 'Diplomado Profesional – Contabilidad y Fiscal Integral'}
                </p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cursos" className="btn-primary">
                Ver mis cursos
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

export default function PagoExitoso() {
  return (
    <Suspense fallback={
      <div className="section-container text-center">
        <p className="text-body">Cargando...</p>
      </div>
    }>
      <PagoExitosoContent />
    </Suspense>
  )
}

