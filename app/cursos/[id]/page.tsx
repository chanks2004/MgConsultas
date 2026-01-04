import Link from 'next/link'
import { ClockIcon, AcademicCapIcon, CheckCircleIcon, UserIcon } from '@heroicons/react/24/outline'
import { notFound } from 'next/navigation'

// Datos de cursos - en producción vendrían de una base de datos
const cursos: Record<string, any> = {
  'contabilidad-basica': {
    id: 'contabilidad-basica',
    nombre: 'Contabilidad Básica para Emprendedores',
    descripcion: 'Aprende los fundamentos de la contabilidad desde cero. Ideal para emprendedores y freelancers que necesitan entender sus finanzas y cumplir correctamente con sus obligaciones contables y fiscales.',
    nivel: 'Básico',
    nivelColor: 'bg-primary-100 text-primary-700',
    duracion: '20 horas',
    modalidad: 'Grabado',
    precio: 1999,
    temario: [
      'Introducción a la contabilidad',
      'Principios contables básicos',
      'Registro de operaciones diarias',
      'Estados financieros básicos',
      'Cierre contable mensual',
      'Facturación y comprobantes',
      'Obligaciones fiscales básicas',
      'Ejercicios prácticos'
    ],
    queAprenderas: [
      'Los fundamentos de la contabilidad',
      'Cómo registrar operaciones contables',
      'A leer e interpretar estados financieros básicos',
      'A realizar el cierre contable mensual',
      'Las obligaciones fiscales básicas',
      'A mantener tus registros contables en orden'
    ],
    paraQuien: [
      'Emprendedores que inician su negocio',
      'Freelancers que necesitan llevar su contabilidad',
      'Personas físicas con actividad empresarial',
      'Cualquiera que quiera aprender contabilidad desde cero'
    ],
    queIncluye: [
      'Acceso ilimitado al curso grabado',
      'Material descargable (PDFs, plantillas)',
      'Ejercicios prácticos',
      'Certificado de finalización',
      'Soporte por correo electrónico'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador público certificado con amplia experiencia en contabilidad y fiscal en México.'
    }
  },
  'obligaciones-fiscales': {
    id: 'obligaciones-fiscales',
    nombre: 'Obligaciones Fiscales del SAT',
    descripcion: 'Domina las obligaciones fiscales mensuales y anuales. Aprende a cumplir correctamente con todas tus obligaciones ante el SAT y evita multas y recargos.',
    nivel: 'Intermedio',
    nivelColor: 'bg-yellow-100 text-yellow-700',
    duracion: '30 horas',
    modalidad: 'En vivo',
    precio: 2999,
    temario: [
      'Obligaciones fiscales mensuales',
      'Declaraciones anuales',
      'Facturación electrónica (CFDI)',
      'Retenciones y pagos provisionales',
      'Cumplimiento con el SAT',
      'Plazos y fechas importantes',
      'Multas y recargos',
      'Casos prácticos'
    ],
    queAprenderas: [
      'Todas las obligaciones fiscales mensuales',
      'Cómo realizar declaraciones anuales',
      'A facturar correctamente con CFDI',
      'A calcular retenciones y pagos provisionales',
      'Los plazos y fechas importantes del SAT',
      'A evitar multas y recargos'
    ],
    paraQuien: [
      'Personas físicas con actividad empresarial',
      'Emprendedores establecidos',
      'Pequeñas empresas',
      'Quienes ya tienen conocimientos básicos de contabilidad'
    ],
    queIncluye: [
      'Sesiones en vivo con interacción',
      'Grabación de las sesiones',
      'Material descargable',
      'Ejercicios prácticos',
      'Certificado de finalización',
      'Soporte durante el curso'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador público certificado especializado en fiscal y cumplimiento con el SAT.'
    }
  },
  'contabilidad-avanzada': {
    id: 'contabilidad-avanzada',
    nombre: 'Contabilidad Avanzada y Análisis Financiero',
    descripcion: 'Técnicas avanzadas de contabilidad y análisis financiero para empresas establecidas. Profundiza en temas complejos y aprende a tomar decisiones basadas en información financiera.',
    nivel: 'Avanzado',
    nivelColor: 'bg-red-100 text-red-700',
    duracion: '40 horas',
    modalidad: 'Grabado',
    precio: 3999,
    temario: [
      'Contabilidad avanzada',
      'Análisis de estados financieros',
      'Presupuestos y proyecciones',
      'Contabilidad de costos',
      'Auditoría básica',
      'Análisis de ratios financieros',
      'Flujo de efectivo',
      'Casos de estudio avanzados'
    ],
    queAprenderas: [
      'Técnicas avanzadas de contabilidad',
      'A analizar estados financieros en profundidad',
      'A crear presupuestos y proyecciones',
      'Contabilidad de costos',
      'A realizar análisis financieros',
      'A tomar decisiones basadas en información financiera'
    ],
    paraQuien: [
      'Contadores que buscan profundizar',
      'Empresarios con empresas establecidas',
      'Profesionales financieros',
      'Quienes ya dominan la contabilidad básica'
    ],
    queIncluye: [
      'Acceso ilimitado al curso grabado',
      'Material descargable avanzado',
      'Casos de estudio reales',
      'Ejercicios complejos',
      'Certificado de finalización',
      'Soporte especializado'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador público certificado con maestría en finanzas y amplia experiencia en contabilidad avanzada.'
    }
  }
}

export default function CursoIndividual({ params }: { params: { id: string } }) {
  const curso = cursos[params.id]

  if (!curso) {
    notFound()
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <div className="max-w-4xl">
            <span className={`inline-block ${curso.nivelColor} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {curso.nivel}
            </span>
            <h1 className="heading-1 text-white mb-4">{curso.nombre}</h1>
            <p className="text-xl text-red-50 mb-6">{curso.descripcion}</p>
            <div className="flex flex-wrap gap-4 text-red-50">
              <div className="flex items-center">
                <ClockIcon className="w-5 h-5 mr-2" />
                <span>{curso.duracion}</span>
              </div>
              <div className="flex items-center">
                <AcademicCapIcon className="w-5 h-5 mr-2" />
                <span>{curso.modalidad}</span>
              </div>
              <div className="text-2xl font-bold">
                ${curso.precio.toLocaleString('es-MX')} MXN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qué aprenderás */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Qué aprenderás</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {curso.queAprenderas.map((item: string, index: number) => (
              <div key={index} className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para quién es */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-2 mb-6">Para quién es este curso</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {curso.paraQuien.map((item: string, index: number) => (
                <div key={index} className="flex items-start bg-white p-4 rounded-lg">
                  <UserIcon className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Qué incluye</h2>
          <div className="space-y-3">
            {curso.queIncluye.map((item: string, index: number) => (
              <div key={index} className="flex items-start bg-gray-50 p-4 rounded-lg">
                <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Temario */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-2 mb-6">Temario del curso</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <ol className="space-y-3">
                {curso.temario.map((tema: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{tema}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Instructor</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="heading-3 mb-2">{curso.instructor.nombre}</h3>
            <p className="text-gray-700">{curso.instructor.descripcion}</p>
          </div>
        </div>
      </section>

      {/* Certificado */}
      <section className="bg-primary-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <CheckCircleIcon className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <h2 className="heading-2 mb-4">Certificado de finalización</h2>
            <p className="text-body mb-6">
              Al completar este curso, recibirás un certificado de finalización respaldado por 
              MG Consultas que puedes agregar a tu perfil de LinkedIn.
            </p>
            <p className="text-sm text-gray-600 mb-6">
              <strong>Importante:</strong> Este es un certificado de finalización con fines educativos. 
              No es un certificado oficial gubernamental.
            </p>
            <Link href="/certificados" className="text-primary-600 hover:underline font-semibold">
              Más información sobre certificados →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA de pago */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h2 className="heading-2 mb-4">¿Listo para comenzar?</h2>
            <p className="text-body mb-6">
              Inscríbete ahora y comienza a aprender contabilidad y temas fiscales de manera clara y práctica.
            </p>
            <div className="text-3xl font-bold text-primary-600 mb-6">
              ${curso.precio.toLocaleString('es-MX')} MXN
            </div>
            <Link href={`/pago?curso=${curso.id}`} className="btn-primary text-lg px-8 py-4">
              Inscribirme ahora
            </Link>
            <p className="text-xs text-gray-500 mt-4">
              Curso con fines educativos. Pago seguro con Stripe.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

