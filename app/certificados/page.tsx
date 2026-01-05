import { AcademicCapIcon, CheckCircleIcon, DocumentTextIcon } from '@heroicons/react/24/outline'
import Logo from '@/components/Logo'

export default function Certificados() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Certificados de Finalización</h1>
          <p className="text-xl text-red-50">
            Obtén tu certificado al completar nuestros cursos
          </p>
        </div>
      </section>

      {/* Qué es el certificado */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="mb-6 flex justify-center">
              <Logo variant="default" size="md" showTagline={true} />
            </div>
            <DocumentTextIcon className="w-16 h-16 text-primary-600 mx-auto mb-6" />
            <h2 className="heading-2 mb-4">¿Qué es el certificado?</h2>
            <p className="text-body">
              Al completar exitosamente cualquiera de nuestros cursos, recibirás un 
              <strong> Certificado de Finalización</strong> respaldado por MG Consultas.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h3 className="heading-3 mb-4">El certificado incluye:</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Nombre del alumno</strong>
                  <p className="text-gray-600 text-sm">Tu nombre completo como aparece en tu inscripción</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Nombre del curso</strong>
                  <p className="text-gray-600 text-sm">El curso que completaste exitosamente</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Horas de capacitación</strong>
                  <p className="text-gray-600 text-sm">El número total de horas del curso completado</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Fecha de finalización</strong>
                  <p className="text-gray-600 text-sm">La fecha en que completaste el curso</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Respaldo de MG Consultas</strong>
                  <p className="text-gray-600 text-sm">Certificado emitido y respaldado por nuestro despacho contable</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Uso del certificado */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-2 mb-6 text-center">¿Cómo puedes usar tu certificado?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <AcademicCapIcon className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="font-semibold mb-2">Agregar a LinkedIn</h3>
                <p className="text-gray-600 text-sm">
                  Puedes agregar tu certificado a tu perfil de LinkedIn en la sección de 
                  &quot;Certificaciones&quot; para mostrar tu capacitación continua.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <DocumentTextIcon className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="font-semibold mb-2">Incluir en tu CV</h3>
                <p className="text-gray-600 text-sm">
                  Puedes mencionar tu certificado en tu currículum vitae para demostrar 
                  tu compromiso con la educación continua.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Importante - NO es oficial */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
            <h3 className="heading-3 mb-4 text-yellow-900">⚠️ Importante: Certificado de Finalización</h3>
            <div className="space-y-3 text-gray-800">
              <p>
                <strong>Este es un Certificado de Finalización</strong> con fines educativos, 
                respaldado por MG Consultas como despacho contable privado.
              </p>
              <p>
                <strong>NO es un certificado oficial gubernamental</strong> y no está:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Avalado por el SAT (Servicio de Administración Tributaria)</li>
                <li>Reconocido por la SEP (Secretaría de Educación Pública)</li>
                <li>Emitido por ninguna institución gubernamental</li>
                <li>Un título profesional o técnico</li>
              </ul>
              <p className="mt-4">
                El certificado demuestra que completaste exitosamente un curso de capacitación 
                contable y fiscal impartido por MG Consultas, pero no tiene validez oficial 
                gubernamental.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo obtenerlo */}
      <section className="bg-primary-50 py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-2 mb-6">¿Cómo obtengo mi certificado?</h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">
                  1
                </div>
                <h3 className="font-semibold mb-2">Inscríbete en un curso</h3>
                <p className="text-sm text-gray-600">
                  Elige el curso que más te interese y completa tu inscripción
                </p>
              </div>
              <div>
                <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">
                  2
                </div>
                <h3 className="font-semibold mb-2">Completa el curso</h3>
                <p className="text-sm text-gray-600">
                  Asiste a todas las sesiones o completa todos los módulos del curso
                </p>
              </div>
              <div>
                <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">
                  3
                </div>
                <h3 className="font-semibold mb-2">Recibe tu certificado</h3>
                <p className="text-sm text-gray-600">
                  Descarga tu certificado digital en PDF automáticamente al finalizar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

