'use client'

import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

interface FAQItem {
  pregunta: string
  respuesta: string
}

const faqs: FAQItem[] = [
  {
    pregunta: '¿Los cursos son oficiales?',
    respuesta: 'No, nuestros cursos no son oficiales gubernamentales. Son cursos de capacitación con fines educativos impartidos por MG Consultas, un despacho contable privado. Los cursos están diseñados para proporcionar conocimientos prácticos sobre contabilidad y temas fiscales, pero no están avalados por el SAT, la SEP ni ninguna institución gubernamental.'
  },
  {
    pregunta: '¿Puedo usar el certificado en LinkedIn?',
    respuesta: 'Sí, puedes agregar tu certificado de finalización a tu perfil de LinkedIn en la sección de "Certificaciones". El certificado demuestra que completaste exitosamente un curso de capacitación contable y fiscal. Sin embargo, es importante aclarar que es un certificado de finalización con fines educativos, no un certificado oficial gubernamental.'
  },
  {
    pregunta: '¿Necesito conocimientos previos?',
    respuesta: 'Depende del curso. Ofrecemos cursos en tres niveles: Básico (para principiantes sin conocimientos previos), Intermedio (para quienes ya tienen conocimientos básicos) y Avanzado (para profesionales que buscan profundizar). Cada curso indica claramente el nivel requerido y el público objetivo.'
  },
  {
    pregunta: '¿Puedo tomar el curso desde cualquier lugar?',
    respuesta: 'Sí, nuestros cursos están diseñados para ser tomados en línea desde cualquier lugar con conexión a internet. Los cursos grabados puedes tomarlos a tu ritmo, y los cursos en vivo se imparten mediante videoconferencia. Solo necesitas una computadora o dispositivo móvil con internet.'
  },
  {
    pregunta: '¿Cómo funcionan las asesorías?',
    respuesta: 'Las asesorías se realizan en línea mediante videoconferencia. Puedes agendar una cita a través de nuestro calendario, seleccionando la fecha y hora que mejor te convenga. El pago se realiza antes de confirmar la cita. Recibirás un enlace de videollamada por correo electrónico. Las asesorías tienen un enfoque educativo y preventivo, y no sustituyen una asesoría fiscal personalizada continua para casos complejos.'
  },
  {
    pregunta: '¿Qué métodos de pago aceptan?',
    respuesta: 'Aceptamos pagos mediante Stripe, que incluye tarjetas de crédito y débito, Apple Pay y Google Pay. Todos los pagos se procesan de forma segura y en pesos mexicanos (MXN).'
  },
  {
    pregunta: '¿Ofrecen reembolsos?',
    respuesta: 'Sí, ofrecemos reembolsos bajo ciertas condiciones. Consulta nuestra Política de Reembolsos para conocer los términos y condiciones específicos. En general, los reembolsos están disponibles si solicitas el reembolso dentro de un plazo determinado después de la compra y antes de acceder a una cantidad significativa del contenido.'
  },
  {
    pregunta: '¿Los cursos sustituyen asesoría fiscal personalizada?',
    respuesta: 'No. Nuestros cursos tienen fines educativos y proporcionan conocimientos generales sobre contabilidad y temas fiscales. No sustituyen una asesoría fiscal o contable personalizada continua, especialmente para casos complejos o situaciones específicas que requieran seguimiento permanente. Cada situación es única y puede requerir asesoría personalizada.'
  },
  {
    pregunta: '¿Cuánto tiempo tengo acceso al curso?',
    respuesta: 'Para los cursos grabados, tienes acceso ilimitado una vez que te inscribes. Para los cursos en vivo, recibirás acceso a la grabación después de la sesión en vivo. El acceso no expira, por lo que puedes revisar el contenido cuando lo necesites.'
  },
  {
    pregunta: '¿Puedo hacer preguntas durante el curso?',
    respuesta: 'Sí, en los cursos en vivo puedes hacer preguntas directamente al instructor durante la sesión. En los cursos grabados, puedes contactarnos por correo electrónico con tus dudas y te responderemos a la brevedad posible.'
  }
]

export default function PreguntasFrecuentes() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Preguntas Frecuentes</h1>
          <p className="text-xl text-red-50">
            Resolvemos tus dudas sobre nuestros cursos y servicios
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.pregunta}
                  </span>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-primary-600 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-700 leading-relaxed">{faq.respuesta}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contacto adicional */}
          <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
            <h2 className="heading-3 mb-4">¿No encontraste tu respuesta?</h2>
            <p className="text-body mb-6">
              Si tienes más preguntas, no dudes en contactarnos. Estamos aquí para ayudarte.
            </p>
            <a href="/contacto" className="btn-primary">
              Contáctanos
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

