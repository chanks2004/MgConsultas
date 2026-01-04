import Link from 'next/link'
import { CheckCircleIcon, AcademicCapIcon, ClockIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'
import Logo from '@/components/Logo'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-20 md:py-32">
        <div className="section-container text-center">
          <div className="mb-8 flex justify-center bg-white/10 backdrop-blur-sm px-8 py-6 rounded-lg inline-block">
            <Logo variant="white" size="lg" showTagline={true} />
          </div>
          <h1 className="heading-1 text-white mb-6">
            Capacitación contable y fiscal clara, práctica y profesional
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-red-50">
            Cursos y asesorías impartidas por contadores preparados en México
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/cursos" className="btn-primary bg-white text-primary-600 hover:bg-red-50">
              Ver cursos
            </Link>
            <Link href="/agendar-asesoria" className="btn-primary bg-white text-primary-600 hover:bg-red-50">
              Agendar asesoría
            </Link>
          </div>
        </div>
      </section>

      {/* Qué hacemos */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Qué hacemos</h2>
          <p className="text-body max-w-3xl mx-auto">
            En MG Consultas ayudamos a las personas a entender, cumplir y optimizar su contabilidad 
            y obligaciones fiscales mediante asesoría profesional y cursos prácticos.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-8 rounded-lg">
            <AcademicCapIcon className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="heading-3 mb-4">Capacitación Contable</h3>
            <p className="text-body">
              Cursos en línea y en vivo desde nivel básico hasta avanzado. Aprende contabilidad 
              y temas fiscales del SAT de manera clara y práctica.
            </p>
          </div>
          <div className="bg-gray-50 p-8 rounded-lg">
            <ShieldCheckIcon className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="heading-3 mb-4">Asesoría Contable</h3>
            <p className="text-body">
              Asesorías en línea con enfoque educativo y preventivo. Resuelve tus dudas contables 
              y fiscales con contadores preparados.
            </p>
          </div>
        </div>
      </section>

      {/* Cursos disponibles */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Cursos disponibles</h2>
            <p className="text-body max-w-3xl mx-auto">
              Explora nuestros cursos diseñados para diferentes niveles de conocimiento
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Ejemplo de curso - se puede hacer dinámico después */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Básico
                </span>
              </div>
              <h3 className="heading-3 mb-3">Contabilidad Básica para Emprendedores</h3>
              <p className="text-gray-600 mb-4">
                Aprende los fundamentos de la contabilidad desde cero. Ideal para emprendedores y freelancers.
              </p>
              <div className="flex items-center text-gray-500 mb-4">
                <ClockIcon className="w-5 h-5 mr-2" />
                <span>20 horas</span>
              </div>
              <Link href="/cursos/contabilidad-basica" className="btn-primary w-full text-center block">
                Ver curso
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Intermedio
                </span>
              </div>
              <h3 className="heading-3 mb-3">Obligaciones Fiscales del SAT</h3>
              <p className="text-gray-600 mb-4">
                Domina las obligaciones fiscales mensuales y anuales. Cumplimiento correcto con el SAT.
              </p>
              <div className="flex items-center text-gray-500 mb-4">
                <ClockIcon className="w-5 h-5 mr-2" />
                <span>30 horas</span>
              </div>
              <Link href="/cursos/obligaciones-fiscales" className="btn-primary w-full text-center block">
                Ver curso
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Avanzado
                </span>
              </div>
              <h3 className="heading-3 mb-3">Contabilidad Avanzada y Análisis Financiero</h3>
              <p className="text-gray-600 mb-4">
                Técnicas avanzadas de contabilidad y análisis financiero para empresas establecidas.
              </p>
              <div className="flex items-center text-gray-500 mb-4">
                <ClockIcon className="w-5 h-5 mr-2" />
                <span>40 horas</span>
              </div>
              <Link href="/cursos/contabilidad-avanzada" className="btn-primary w-full text-center block">
                Ver curso
              </Link>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link href="/cursos" className="btn-secondary">
              Ver todos los cursos
            </Link>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Cómo funciona</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">1</span>
            </div>
            <h3 className="font-semibold mb-2">Elige tu curso</h3>
            <p className="text-gray-600">Selecciona el curso que mejor se adapte a tus necesidades</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">2</span>
            </div>
            <h3 className="font-semibold mb-2">Inscríbete y paga</h3>
            <p className="text-gray-600">Realiza el pago de forma segura con Stripe</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">3</span>
            </div>
            <h3 className="font-semibold mb-2">Aprende a tu ritmo</h3>
            <p className="text-gray-600">Accede al contenido y aprende cuando quieras</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">4</span>
            </div>
            <h3 className="font-semibold mb-2">Obtén tu certificado</h3>
            <p className="text-gray-600">Recibe tu certificado de finalización al completar</p>
          </div>
        </div>
      </section>

      {/* Certificados */}
      <section className="bg-primary-50 py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <CheckCircleIcon className="w-16 h-16 text-primary-600 mx-auto mb-6" />
            <h2 className="heading-2 mb-4">Certificados de finalización</h2>
            <p className="text-body mb-6">
              Al completar cualquiera de nuestros cursos, recibirás un certificado de finalización 
              respaldado por MG Consultas que puedes agregar a tu perfil de LinkedIn.
            </p>
            <p className="text-sm text-gray-600 mb-6">
              <strong>Importante:</strong> Este es un certificado de finalización con fines educativos. 
              No es un certificado oficial gubernamental.
            </p>
            <Link href="/certificados" className="btn-primary">
              Más información sobre certificados
            </Link>
          </div>
        </div>
      </section>

      {/* Confianza y legalidad */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Confianza y legalidad</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6">
            <ShieldCheckIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Despacho legalmente constituido</h3>
            <p className="text-gray-600">MG Consultas es un despacho contable privado legalmente establecido en México</p>
          </div>
          <div className="text-center p-6">
            <CheckCircleIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Contadores preparados</h3>
            <p className="text-gray-600">Todos nuestros cursos y asesorías son impartidos por contadores certificados</p>
          </div>
          <div className="text-center p-6">
            <AcademicCapIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Contenido actualizado</h3>
            <p className="text-gray-600">Nuestros cursos se actualizan constantemente según la normativa vigente</p>
          </div>
        </div>
      </section>
    </div>
  )
}

