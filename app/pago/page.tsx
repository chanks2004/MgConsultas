'use client'

import { useState, Suspense, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useSearchParams, useRouter } from 'next/navigation'

// Inicializar Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

// Datos de cursos - en producción vendrían de una base de datos
const cursos: Record<string, any> = {
  'nivel-basico': {
    nombre: 'Nivel Básico – Contabilidad y Fiscal para Emprendedores',
    precio: 799
  },
  'nivel-intermedio': {
    nombre: 'Nivel Intermedio – Obligaciones Fiscales Esenciales',
    precio: 1999
  },
  'nivel-avanzado': {
    nombre: 'Nivel Avanzado – Cumplimiento y Control Fiscal',
    precio: 3499
  },
  'especialidad-cfdi': {
    nombre: 'Especialidad – CFDI y Reformas Fiscales',
    precio: 4499
  },
  'diplomado-profesional': {
    nombre: 'Diplomado Profesional – Contabilidad y Fiscal Integral',
    precio: 7999
  }
}

function CheckoutForm({ cursoId, curso, clientSecret }: { cursoId: string, curso: any, clientSecret: string }) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [nombre, setNombre] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!stripe || !elements) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Confirmar el pago
      const { error: submitError } = await elements.submit()
      if (submitError) {
        setError(submitError.message || 'Error al procesar el formulario')
        setLoading(false)
        return
      }

      const { error: confirmError } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/pago-exitoso?curso=${cursoId}`,
          receipt_email: email || undefined,
        },
        redirect: 'if_required',
      })

      if (confirmError) {
        setError(confirmError.message || 'Error al procesar el pago')
        setLoading(false)
      } else {
        // Pago exitoso
        router.push(`/pago-exitoso?curso=${cursoId}`)
      }
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado')
      setLoading(false)
    }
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

      <div>
        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
          Nombre completo *
        </label>
        <input
          type="text"
          id="nombre"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Correo electrónico *
        </label>
        <input
          type="email"
          id="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      <div className="border border-gray-300 rounded-lg p-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Información de pago
        </label>
        <PaymentElement
          options={{
            layout: 'tabs',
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
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!curso) return

    // Crear PaymentIntent cuando se carga el componente
    const createPaymentIntent = async () => {
      try {
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            cursoId,
          }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || 'Error al crear el intento de pago')
        }

        const data = await response.json()
        if (!data.clientSecret) {
          throw new Error('No se recibió el client secret del servidor')
        }
        setClientSecret(data.clientSecret)
      } catch (err: any) {
        setError(err.message || 'Error al inicializar el pago')
      } finally {
        setLoading(false)
      }
    }

    createPaymentIntent()
  }, [cursoId, curso])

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

  if (loading) {
    return (
      <div className="section-container text-center">
        <p className="text-body">Cargando...</p>
      </div>
    )
  }

  if (error || !clientSecret) {
    return (
      <div className="section-container text-center">
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
          {error || 'Error al inicializar el pago'}
        </div>
        <a href="/cursos" className="btn-primary">
          Volver a cursos
        </a>
      </div>
    )
  }

  const options = {
    clientSecret,
    appearance: {
      theme: 'stripe' as const,
    },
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
            <Elements stripe={stripePromise} options={options}>
              <CheckoutForm cursoId={cursoId!} curso={curso} clientSecret={clientSecret} />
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

