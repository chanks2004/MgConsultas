'use client'

import { useState } from 'react'
import { EnvelopeIcon } from '@heroicons/react/24/outline'

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Aquí iría la lógica para enviar el formulario
    // Por ahora simulamos el envío
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        nombre: '',
        email: '',
        asunto: '',
        mensaje: ''
      })
    }, 1000)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Contacto</h1>
          <p className="text-xl text-red-50">
            Estamos aquí para ayudarte. Contáctanos y te responderemos a la brevedad
          </p>
        </div>
      </section>

      {/* Formulario y información */}
      <section className="section-container">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Formulario */}
          <div>
            <h2 className="heading-2 mb-6">Envíanos un mensaje</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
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
                  onChange={handleChange}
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
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label htmlFor="asunto" className="block text-sm font-medium text-gray-700 mb-2">
                  Asunto *
                </label>
                <select
                  id="asunto"
                  name="asunto"
                  required
                  value={formData.asunto}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="curso">Información sobre cursos</option>
                  <option value="asesoria">Agendar asesoría</option>
                  <option value="certificado">Consulta sobre certificados</option>
                  <option value="pago">Problema con pago</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  rows={6}
                  value={formData.mensaje}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                  ¡Mensaje enviado exitosamente! Te responderemos pronto.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                  Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </form>
          </div>

          {/* Información de contacto */}
          <div>
            <h2 className="heading-2 mb-6">Información de contacto</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <EnvelopeIcon className="w-6 h-6 text-primary-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Correo electrónico</h3>
                  <a href="mailto:contactomgconsultas@gmail.com" className="text-primary-600 hover:underline">
                    contactomgconsultas@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold mb-3">Horario de atención</h3>
              <p className="text-gray-600 text-sm mb-2">
                <strong>Lunes a Viernes:</strong> 9:00 AM - 6:00 PM
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Sábados:</strong> 10:00 AM - 2:00 PM
              </p>
              <p className="text-gray-600 text-sm mt-2">
                <strong>Domingos:</strong> Cerrado
              </p>
            </div>

            <div className="mt-8 bg-primary-50 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">¿Prefieres agendar una asesoría?</h3>
              <p className="text-gray-700 text-sm mb-4">
                Si necesitas una consulta más personalizada, puedes agendar una asesoría en línea.
              </p>
              <a href="/agendar-asesoria" className="btn-primary text-sm">
                Agendar asesoría
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

