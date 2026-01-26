import { google } from 'googleapis'

// Configurar autenticación con Google Calendar
// Usa Service Account para automatización
async function getCalendarClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      project_id: process.env.GOOGLE_PROJECT_ID,
    },
    scopes: ['https://www.googleapis.com/auth/calendar'],
  })

  const calendar = google.calendar({ version: 'v3', auth })
  return calendar
}

export async function createCalendarEvent({
  fecha,
  hora,
  nombre,
  email,
  telefono,
  motivo,
}: {
  fecha: string
  hora: string
  nombre: string
  email: string
  telefono?: string
  motivo?: string
}) {
  try {
    const calendar = await getCalendarClient()
    
    // Parsear fecha y hora
    const fechaObj = new Date(fecha)
    const [horas, minutos] = hora.split(':')
    fechaObj.setHours(parseInt(horas), parseInt(minutos), 0, 0)
    
    // Fecha de fin (1 hora después)
    const fechaFin = new Date(fechaObj)
    fechaFin.setHours(fechaFin.getHours() + 1)

    // Crear el evento
    const event = {
      summary: `Asesoría Contable - ${nombre}`,
      description: `Asesoría contable y fiscal\n\nCliente: ${nombre}\nEmail: ${email}${telefono ? `\nTeléfono: ${telefono}` : ''}${motivo ? `\nMotivo: ${motivo}` : ''}\n\nAsesoría de 60 minutos en línea.`,
      start: {
        dateTime: fechaObj.toISOString(),
        timeZone: 'America/Mexico_City',
      },
      end: {
        dateTime: fechaFin.toISOString(),
        timeZone: 'America/Mexico_City',
      },
      attendees: [
        { email: email },
        { email: 'contactomgconsultas@gmail.com' },
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 }, // 1 día antes
          { method: 'popup', minutes: 30 }, // 30 minutos antes
        ],
      },
      conferenceData: {
        createRequest: {
          requestId: `asesoria-${Date.now()}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
    }

    // Insertar el evento en el calendario
    const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary'
    const response = await calendar.events.insert({
      calendarId,
      requestBody: event,
      conferenceDataVersion: 1,
    })

    return {
      success: true,
      eventId: response.data.id,
      hangoutLink: response.data.hangoutLink,
      htmlLink: response.data.htmlLink,
    }
  } catch (error: any) {
    console.error('Error creating calendar event:', error)
    throw new Error(`Error al crear evento en calendario: ${error.message}`)
  }
}

