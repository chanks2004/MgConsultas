'use client'

import { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { ClockIcon, VideoCameraIcon } from '@heroicons/react/24/outline'

type ValuePiece = Date | null
type Value = ValuePiece | [ValuePiece, ValuePiece]

export default function AgendarAsesoria() {
  const [date, setDate] = useState<Value>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    motivo: ''
  })

  // Horarios disponibles (ejemplo)
  const horariosDisponibles = [
    '09:00', '10:00', '11:00', '12:00',
    '14:00', '15:00', '16:00', '17:00'
  ]

  const handleDateChange = (value: Value) => {
    setDate(value)
    setSelectedTime('') // Resetear hora al cambiar fecha
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!date || !selectedTime) {
      alert('Por favor selecciona una fecha y hora')
      return
    }

    // Redirigir a la página de pago con los datos
    const fechaStr = date instanceof Date ? date.toISOString() : ''
    const params = new URLSearchParams({
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
      fecha: fechaStr,
      hora: selectedTime,
      motivo: formData.motivo,
    })

    window.location.href = `/pago-asesoria?${params.toString()}`
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Agenda tu Asesoría</h1>
          <p className="text-xl text-red-50">
            Resuelve tus dudas contables y fiscales con nuestros contadores preparados
          </p>
        </div>
      </section>

      {/* Información */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-blue-50 border-l-4 border-primary-600 p-6 rounded-lg mb-8">
            <h3 className="font-semibold mb-2">Sobre nuestras asesorías</h3>
            <p className="text-sm text-gray-700 mb-2">
              Nuestras asesorías en línea tienen un enfoque educativo y preventivo. Te ayudamos 
              a entender y cumplir correctamente con tus obligaciones contables y fiscales.
            </p>
            <p className="text-sm text-gray-700">
              <strong>Importante:</strong> Las asesorías no sustituyen una asesoría fiscal 
              personalizada continua para casos complejos o situaciones específicas que requieran 
              seguimiento permanente.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <VideoCameraIcon className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold mb-2">Asesoría en línea</h3>
              <p className="text-sm text-gray-600">
                Sesión de videollamada en tiempo real con un contador preparado
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <ClockIcon className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold mb-2">Duración</h3>
              <p className="text-sm text-gray-600">
                Sesiones de 60 minutos para resolver tus dudas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de agendamiento */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-2 mb-8 text-center">Selecciona fecha y hora</h2>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Calendario */}
                <div>
                  <h3 className="font-semibold mb-4">Selecciona la fecha</h3>
                  <div className="flex justify-center">
                    <Calendar
                      onChange={handleDateChange}
                      value={date}
                      minDate={new Date()}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Horarios */}
                <div>
                  <h3 className="font-semibold mb-4">Selecciona la hora</h3>
                  {date ? (
                    <div className="grid grid-cols-2 gap-3">
                      {horariosDisponibles.map((hora) => (
                        <button
                          key={hora}
                          type="button"
                          onClick={() => setSelectedTime(hora)}
                          className={`p-3 rounded-lg border-2 transition-colors ${
                            selectedTime === hora
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-300 hover:border-primary-300'
                          }`}
                        >
                          {hora}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      Primero selecciona una fecha
                    </p>
                  )}
                </div>
              </div>

              {/* Información del cliente */}
              <div className="border-t pt-8">
                <h3 className="font-semibold mb-6">Tu información</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="motivo" className="block text-sm font-medium text-gray-700 mb-2">
                      Motivo de la asesoría *
                    </label>
                    <select
                      id="motivo"
                      name="motivo"
                      required
                      value={formData.motivo}
                      onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="">Selecciona un motivo</option>
                      <option value="obligaciones">Obligaciones fiscales</option>
                      <option value="facturacion">Facturación electrónica</option>
                      <option value="declaraciones">Declaraciones</option>
                      <option value="contabilidad">Contabilidad general</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Resumen y pago */}
              {date && selectedTime && (
                <div className="border-t pt-8 mt-8">
                  <h3 className="font-semibold mb-4">Resumen</h3>
                  <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Fecha:</span>
                      <span className="font-semibold">
                        {date instanceof Date ? date.toLocaleDateString('es-MX', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        }) : ''}
                      </span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Hora:</span>
                      <span className="font-semibold">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-gray-600">Precio:</span>
                      <span className="text-xl font-bold text-primary-600">$1,500 MXN</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">
                    El pago se realizará antes de confirmar la cita. Recibirás un enlace de 
                    videollamada por correo electrónico después del pago.
                  </p>
                  <button
                    type="submit"
                    className="btn-primary w-full"
                  >
                    Proceder al pago
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

