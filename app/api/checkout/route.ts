export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

// Datos de cursos - en producción vendrían de una base de datos
const cursos: Record<string, { nombre: string; precio: number }> = {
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

// Precio de asesoría
const PRECIO_ASESORIA = 1500

export async function POST(request: NextRequest) {
  try {
    // Verificar que Stripe esté configurado
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error('STRIPE_SECRET_KEY no está configurada en las variables de entorno')
      return NextResponse.json(
        { error: 'Error de configuración del servidor. La clave de Stripe no está configurada.' },
        { status: 500 }
      )
    }

    // Verificar que la clave no esté vacía
    if (process.env.STRIPE_SECRET_KEY.trim() === '') {
      console.error('STRIPE_SECRET_KEY está vacía')
      return NextResponse.json(
        { error: 'Error de configuración del servidor. La clave de Stripe está vacía.' },
        { status: 500 }
      )
    }

    // Verificar formato básico de la clave (debe empezar con sk_)
    if (!process.env.STRIPE_SECRET_KEY.startsWith('sk_')) {
      console.error('STRIPE_SECRET_KEY no tiene el formato correcto (debe empezar con sk_)')
      return NextResponse.json(
        { error: 'Error de configuración: La clave de Stripe no tiene el formato correcto.' },
        { status: 500 }
      )
    }

    // Inicializar Stripe después de validar la clave
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    })

    const body = await request.json()
    const { cursoId, asesoria, email, nombre, fecha, hora, motivo, telefono } = body
    
    console.log('Request recibido:', { cursoId, asesoria, hasEmail: !!email, hasNombre: !!nombre })

    let amount: number
    let metadata: Record<string, string>

    if (asesoria) {
      // Pago de asesoría
      amount = PRECIO_ASESORIA * 100 // Convertir a centavos
      metadata = {
        tipo: 'asesoria',
        email: email || '',
        nombre: nombre || '',
        telefono: telefono || '',
        fecha: fecha || '',
        hora: hora || '',
        motivo: motivo || '',
      }
    } else if (cursoId && cursos[cursoId]) {
      // Pago de curso
      const curso = cursos[cursoId]
      amount = curso.precio * 100
      metadata = {
        tipo: 'curso',
        cursoId,
        cursoNombre: curso.nombre,
        email: email || '',
        nombre: nombre || '',
      }
    } else {
      return NextResponse.json(
        { error: 'Curso o asesoría no encontrado' },
        { status: 400 }
      )
    }

    // Crear PaymentIntent en Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'mxn',
      metadata,
      automatic_payment_methods: {
        enabled: true,
      },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error: any) {
    console.error('Error creating payment intent:', error)
    
    // Mensajes de error más específicos
    let errorMessage = 'Error al procesar el pago'
    
    if (error.type === 'StripeInvalidRequestError') {
      errorMessage = 'Error en la configuración de pago. Por favor verifica los datos.'
    } else if (error.type === 'StripeAPIError') {
      errorMessage = 'Error de conexión con el procesador de pagos. Por favor intenta de nuevo.'
    } else if (error.message) {
      errorMessage = error.message
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
