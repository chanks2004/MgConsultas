import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createCalendarEvent } from '@/lib/google-calendar'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'No signature' },
      { status: 400 }
    )
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message)
    return NextResponse.json(
      { error: `Webhook Error: ${err.message}` },
      { status: 400 }
    )
  }

  // Manejar diferentes tipos de eventos
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      console.log('PaymentIntent succeeded:', paymentIntent.id)
      
      const { tipo, cursoId, cursoNombre, email, nombre, fecha, hora, motivo } = paymentIntent.metadata
      
      if (tipo === 'asesoria') {
        // Lógica para asesoría
        console.log('Asesoría agendada:', {
          email,
          nombre,
          fecha,
          hora,
          motivo,
        })
        
        try {
          // Crear evento en Google Calendar
          if (fecha && hora && nombre && email) {
            const calendarResult = await createCalendarEvent({
              fecha,
              hora,
              nombre,
              email,
              telefono: paymentIntent.metadata.telefono,
              motivo,
            })
            
            console.log('Evento creado en Google Calendar:', calendarResult.eventId)
            console.log('Link de videollamada:', calendarResult.hangoutLink)
            
            // TODO: Enviar correo de confirmación con el link de videollamada
            // await sendAsesoriaConfirmationEmail(email, nombre, fecha, hora, calendarResult.hangoutLink)
          }
        } catch (error: any) {
          console.error('Error al crear evento en calendario:', error)
          // No fallar el webhook si falla el calendario, pero registrar el error
        }
        
        // TODO: Guardar en base de datos
        // await saveAsesoriaToDatabase(paymentIntent.metadata)
      } else if (tipo === 'curso') {
        // Lógica para curso
        console.log('Curso comprado:', {
          cursoId,
          cursoNombre,
          email,
          nombre,
        })
        
        // TODO: Implementar lógica de negocio aquí
        // Ejemplo:
        // await sendConfirmationEmail(email, cursoNombre)
        // await grantCourseAccess(email, cursoId)
        // await savePurchaseToDatabase(paymentIntent.metadata)
      }
      
      break

    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object as Stripe.PaymentIntent
      console.log('PaymentIntent failed:', failedPayment.id)
      // Manejar pago fallido
      break

    default:
      console.log(`Unhandled event type: ${event.type}`)
  }

  return NextResponse.json({ received: true })
}

