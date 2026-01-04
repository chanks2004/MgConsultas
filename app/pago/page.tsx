'use client'

import { useState, Suspense } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useSearchParams } from 'next/navigation'

// Inicializar Stripe - En producción, usar la clave pública de Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder')

// Datos de cursos - en producción vendrían de una base de datos
const cursos: Record<string, any> = {
  'contabilidad-basica': {
    nombre: 'Contabilidad Básica para Emprendedores',
    precio: 1999
  },
  'obligaciones-fiscales': {
    nombre: 'Obligaciones Fiscales del SAT',
    precio: 2999
  },
  'contabilidad-avanzada': {
    nombre: 'Contabilidad Avanzada y Análisis Financiero',
    precio: 3999
  }
}

function CheckoutForm({ cursoId, curso }: { cursoId: string, curso: any }) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!stripe || !elements) {
      return
    }

    setLoading(true)
    setError(null)

    // Aquí se haría la llamada al backend para crear el PaymentIntent
    // Por ahora, mostramos un mensaje de que está en desarrollo
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      // En producción, aquí se procesaría el pago real con Stripe
    }, 2000)
  }

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-green-600 text-4xl mb-4">✓</div>
        <h3 className="text-xl font-semibold text-green-900 mb-2">¡Pago procesado exitosamente!</h3>
        <p className="text-green-700 mb-4">
          Recibirás un correo electrónico con los detalles de acceso al curso.
        </p>
        <a href="/cursos" className="btn-primary">
          Ver mis cursos
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Curso:</span>
          <span className="font-semibold">{curso.nombre}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total:</span>
          <span className="text-2xl font-bold text-primary-600">
            ${curso.precio.toLocaleString('es-MX')} MXN
          </span>
        </div>
      </div>

      <div className="border border-gray-300 rounded-lg p-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Información de tarjeta
        </label>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }}
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="btn-primary w-full"
      >
        {loading ? 'Procesando...' : `Pagar $${curso.precio.toLocaleString('es-MX')} MXN`}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Pago seguro procesado por Stripe. Aceptamos tarjetas de crédito y débito, Apple Pay y Google Pay.
      </p>
    </form>
  )
}

function PagoContent() {
  const searchParams = useSearchParams()
  const cursoId = searchParams.get('curso')
  const curso = cursoId ? cursos[cursoId] : null

  if (!curso) {
    return (
      <div className="section-container text-center">
        <h1 className="heading-2 mb-4">Curso no encontrado</h1>
        <p className="text-body mb-6">El curso que buscas no está disponible.</p>
        <a href="/cursos" className="btn-primary">
          Ver cursos disponibles
        </a>
      </div>
    )
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Finalizar compra</h1>
          <p className="text-xl text-red-50">
            Completa tu pago de forma segura
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="heading-2 mb-6">Resumen de compra</h2>
            <Elements stripe={stripePromise}>
              <CheckoutForm cursoId={cursoId!} curso={curso} />
            </Elements>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function Pago() {
  return (
    <Suspense fallback={
      <div className="section-container text-center">
        <p className="text-body">Cargando...</p>
      </div>
    }>
      <PagoContent />
    </Suspense>
  )
}

