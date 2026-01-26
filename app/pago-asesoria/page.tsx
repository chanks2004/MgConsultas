'use client'

import { useState, Suspense, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useSearchParams, useRouter } from 'next/navigation'

// Inicializar Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

const PRECIO_ASESORIA = 1500

function CheckoutForm({ clientSecret, formData }: { clientSecret: string, formData: any }) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!stripe || !elements) {
      return
    }

    setLoading(true)
    setError(null)

    try {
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
          return_url: `${window.location.origin}/asesoria-exitosa`,
          receipt_email: formData.email || undefined,
        },
        redirect: 'if_required',
      })

      if (confirmError) {
        setError(confirmError.message || 'Error al procesar el pago')
        setLoading(false)
      } else {
        router.push('/asesoria-exitosa')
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
          <span className="text-gray-600">Servicio:</span>
          <span className="font-semibold">Asesoría Contable</span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Fecha:</span>
          <span className="font-semibold">
            {formData.fecha ? new Date(formData.fecha).toLocaleDateString('es-MX', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            }) : ''}
          </span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Hora:</span>
          <span className="font-semibold">{formData.hora}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t">
          <span className="text-gray-600">Total:</span>
          <span className="text-2xl font-bold text-primary-600">
            ${PRECIO_ASESORIA.toLocaleString('es-MX')} MXN
          </span>
        </div>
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
        {loading ? 'Procesando...' : `Pagar $${PRECIO_ASESORIA.toLocaleString('es-MX')} MXN`}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Pago seguro procesado por Stripe. Aceptamos tarjetas de crédito y débito, Apple Pay y Google Pay.
      </p>
    </form>
  )
}

function PagoAsesoriaContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    motivo: ''
  })

  useEffect(() => {
    // Obtener datos de la URL o localStorage
    const nombre = searchParams.get('nombre') || ''
    const email = searchParams.get('email') || ''
    const telefono = searchParams.get('telefono') || ''
    const fecha = searchParams.get('fecha') || ''
    const hora = searchParams.get('hora') || ''
    const motivo = searchParams.get('motivo') || ''

    if (!fecha || !hora || !nombre || !email) {
      setError('Faltan datos necesarios para procesar el pago')
      setLoading(false)
      return
    }

    setFormData({ nombre, email, telefono, fecha, hora, motivo })

    // Crear PaymentIntent
    const createPaymentIntent = async () => {
      try {
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            asesoria: true,
            nombre,
            email,
            telefono,
            fecha,
            hora,
            motivo,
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
  }, [searchParams])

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
        <a href="/agendar-asesoria" className="btn-primary">
          Volver a agendar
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
          <h1 className="heading-1 text-white mb-4">Finalizar pago de asesoría</h1>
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
              <CheckoutForm clientSecret={clientSecret} formData={formData} />
            </Elements>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function PagoAsesoria() {
  return (
    <Suspense fallback={
      <div className="section-container text-center">
        <p className="text-body">Cargando...</p>
      </div>
    }>
      <PagoAsesoriaContent />
    </Suspense>
  )
}

