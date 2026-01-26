import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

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
    const body = await request.json()
    const { cursoId, asesoria, email, nombre, fecha, hora, motivo, telefono } = body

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
    return NextResponse.json(
      { error: error.message || 'Error al procesar el pago' },
      { status: 500 }
    )
  }
}
