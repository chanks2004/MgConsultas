import Link from 'next/link'
import { VideoCameraIcon, AcademicCapIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function Servicios() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Nuestros Servicios</h1>
          <p className="text-xl text-red-50">
            Capacitación contable y asesoría profesional para cumplir con tus obligaciones fiscales
          </p>
        </div>
      </section>

      {/* Asesoría Contable */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto mb-16">
          <div className="flex items-start mb-6">
            <VideoCameraIcon className="w-12 h-12 text-primary-600 mr-4 flex-shrink-0" />
            <div>
              <h2 className="heading-2 mb-4">Asesoría Contable</h2>
              <p className="text-body mb-4">
                Nuestras asesorías en línea están diseñadas para resolver tus dudas contables y 
                fiscales de manera clara y profesional. Trabajamos con un enfoque educativo y 
                preventivo para ayudarte a entender y cumplir correctamente con tus obligaciones.
              </p>
              <div className="bg-blue-50 border-l-4 border-primary-600 p-4 mb-4">
                <p className="text-sm text-gray-700">
                  <strong>Importante:</strong> Nuestras asesorías tienen fines educativos y 
                  preventivos. No sustituyen una asesoría fiscal personalizada continua para 
                  casos complejos o situaciones específicas que requieran seguimiento permanente.
                </p>
              </div>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Asesorías en línea en tiempo real</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Resolución de dudas contables y fiscales</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Enfoque educativo y preventivo</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Impartidas por contadores preparados</span>
                </li>
              </ul>
              <Link href="/agendar-asesoria" className="btn-primary">
                Agendar una asesoría
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capacitación Contable */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start mb-6">
              <AcademicCapIcon className="w-12 h-12 text-primary-600 mr-4 flex-shrink-0" />
              <div>
                <h2 className="heading-2 mb-4">Capacitación Contable</h2>
                <p className="text-body mb-6">
                  Ofrecemos cursos en línea diseñados para diferentes niveles de conocimiento, 
                  desde principiantes hasta avanzados. Aprende contabilidad y temas fiscales del 
                  SAT de manera clara, práctica y profesional.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <VideoCameraIcon className="w-8 h-8 text-primary-600 mr-3" />
                  <h3 className="heading-3">Cursos en Vivo</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Participa en sesiones en vivo donde puedes interactuar con el instructor y 
                  hacer preguntas en tiempo real.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Interacción en tiempo real</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Resolución de dudas inmediata</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Grabación disponible después</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-primary-600 mr-3" />
                  <h3 className="heading-3">Cursos Grabados</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Accede a cursos previamente grabados y aprende a tu propio ritmo, cuando y 
                  donde quieras.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Aprende a tu ritmo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Acceso ilimitado</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Desde cualquier lugar</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <h3 className="heading-3 mb-4">Niveles de Contenido</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <span className="text-2xl font-bold text-primary-600 mb-2 block">Básico</span>
                  <p className="text-sm text-gray-700">
                    Para principiantes que quieren aprender desde cero
                  </p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <span className="text-2xl font-bold text-yellow-600 mb-2 block">Intermedio</span>
                  <p className="text-sm text-gray-700">
                    Para quienes ya tienen conocimientos básicos
                  </p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl font-bold text-red-600 mb-2 block">Avanzado</span>
                  <p className="text-sm text-gray-700">
                    Para profesionales que buscan profundizar
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link href="/cursos" className="btn-primary">
                Ver todos los cursos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

