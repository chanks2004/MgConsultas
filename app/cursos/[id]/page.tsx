import Link from 'next/link'
import { ClockIcon, AcademicCapIcon, CheckCircleIcon, UserIcon } from '@heroicons/react/24/outline'
import { notFound } from 'next/navigation'

// Datos de cursos - en producción vendrían de una base de datos
const cursos: Record<string, any> = {
  'nivel-basico': {
    id: 'nivel-basico',
    nombre: 'Nivel Básico – Contabilidad y Fiscal para Emprendedores',
    descripcion: 'Curso introductorio ideal para emprendedores, freelancers y personas sin formación contable que necesitan entender lo básico para cumplir correctamente.',
    nivel: 'Básico',
    nivelColor: 'bg-primary-100 text-primary-700',
    duracion: '1-2 horas',
    modalidad: 'En vivo',
    precio: 799,
    temario: [
      'Fundamentos de contabilidad',
      'Ingresos, gastos y registros básicos',
      'Introducción a ISR e IVA',
      'Uso inicial del SAT',
      'Registro de operaciones diarias',
      'Comprobantes fiscales básicos',
      'Obligaciones fiscales iniciales',
      'Ejercicios prácticos'
    ],
    queAprenderas: [
      'Los fundamentos de la contabilidad',
      'Cómo registrar ingresos y gastos',
      'Introducción a ISR e IVA',
      'Uso básico del portal del SAT',
      'A mantener registros contables básicos',
      'A cumplir con obligaciones fiscales iniciales'
    ],
    paraQuien: [
      'Emprendedores que inician su negocio',
      'Freelancers sin formación contable',
      'Personas que necesitan entender lo básico',
      'Quienes buscan cumplir correctamente desde el inicio'
    ],
    queIncluye: [
      'Sesiones en vivo con interacción',
      'Grabación de las sesiones',
      'Material descargable (PDFs, plantillas)',
      'Ejercicios prácticos',
      'Certificado de finalización válido para LinkedIn y CV',
      'Soporte durante el curso'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador del despacho MG Consultas con más de 35 años de experiencia, tomando diplomados todos los años y actualizándose constantemente en contabilidad y fiscal en México.'
    }
  },
  'nivel-intermedio': {
    id: 'nivel-intermedio',
    nombre: 'Nivel Intermedio – Obligaciones Fiscales Esenciales',
    descripcion: 'Aprende a cumplir correctamente con tus obligaciones fiscales mensuales y anuales ante el SAT de forma práctica.',
    nivel: 'Intermedio',
    nivelColor: 'bg-yellow-100 text-yellow-700',
    duracion: '6-8 horas',
    modalidad: 'En vivo',
    precio: 1999,
    temario: [
      'Obligaciones fiscales ante el SAT',
      'Declaraciones mensuales y anuales',
      'Facturación electrónica (CFDI)',
      'Contabilidad electrónica básica',
      'Retenciones y pagos provisionales',
      'Plazos y fechas importantes',
      'Multas y recargos',
      'Casos prácticos'
    ],
    queAprenderas: [
      'Todas las obligaciones fiscales mensuales',
      'Cómo realizar declaraciones anuales',
      'A facturar correctamente con CFDI',
      'Contabilidad electrónica básica',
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
      'Certificado de finalización válido para LinkedIn y CV',
      'Soporte durante el curso'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador del despacho MG Consultas con más de 35 años de experiencia, tomando diplomados todos los años y actualizándose constantemente en fiscal y cumplimiento con el SAT.'
    }
  },
  'nivel-avanzado': {
    id: 'nivel-avanzado',
    nombre: 'Nivel Avanzado – Cumplimiento y Control Fiscal',
    descripcion: 'Curso dirigido a contadores, administradores o responsables fiscales que buscan dominar el cumplimiento fiscal y reducir riesgos.',
    nivel: 'Avanzado',
    nivelColor: 'bg-red-100 text-red-700',
    duracion: '8-12 horas',
    modalidad: 'En vivo',
    precio: 3499,
    temario: [
      'Normatividad fiscal vigente',
      'Declaraciones complejas',
      'Control y revisión fiscal',
      'Casos prácticos reales',
      'Auditorías y fiscalizaciones',
      'Estrategias de cumplimiento',
      'Reducción de riesgos fiscales',
      'Análisis de casos complejos'
    ],
    queAprenderas: [
      'Normatividad fiscal vigente y actualizaciones',
      'A realizar declaraciones complejas',
      'Control y revisión fiscal',
      'A manejar auditorías y fiscalizaciones',
      'Estrategias para reducir riesgos fiscales',
      'A analizar casos prácticos reales'
    ],
    paraQuien: [
      'Contadores profesionales',
      'Administradores fiscales',
      'Responsables fiscales de empresas',
      'Quienes buscan dominar el cumplimiento fiscal'
    ],
    queIncluye: [
      'Sesiones en vivo con interacción',
      'Grabación de las sesiones',
      'Material descargable avanzado',
      'Casos prácticos reales',
      'Ejercicios complejos',
      'Certificado de finalización válido para LinkedIn y CV',
      'Soporte durante el curso'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador del despacho MG Consultas con más de 35 años de experiencia, tomando diplomados todos los años y actualizándose constantemente en cumplimiento fiscal y control fiscal.'
    }
  },
  'especialidad-cfdi': {
    id: 'especialidad-cfdi',
    nombre: 'Especialidad – CFDI y Reformas Fiscales',
    descripcion: 'Especialízate en CFDI y reformas fiscales actuales para evitar errores comunes y sanciones.',
    nivel: 'Especialidad',
    nivelColor: 'bg-purple-100 text-purple-700',
    duracion: '14-16 horas',
    modalidad: 'En vivo',
    precio: 4499,
    temario: [
      'CFDI 4.0 y complementos',
      'Cancelaciones y correcciones',
      'Reformas fiscales recientes',
      'Casos de fiscalización',
      'Complementos de pago',
      'Retenciones e información de pagos',
      'Actualizaciones normativas',
      'Casos prácticos especializados'
    ],
    queAprenderas: [
      'CFDI 4.0 y todos sus complementos',
      'A realizar cancelaciones y correcciones correctamente',
      'Reformas fiscales recientes y su aplicación',
      'A manejar casos de fiscalización',
      'Complementos de pago y retenciones',
      'A evitar errores comunes y sanciones'
    ],
    paraQuien: [
      'Contadores especializados en fiscal',
      'Responsables de facturación',
      'Administradores que manejan CFDI',
      'Quienes buscan especializarse en CFDI'
    ],
    queIncluye: [
      'Sesiones en vivo con interacción',
      'Grabación de las sesiones',
      'Material descargable especializado',
      'Casos prácticos de CFDI',
      'Ejercicios con CFDI 4.0',
      'Certificado de finalización válido para LinkedIn y CV',
      'Soporte durante el curso'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador del despacho MG Consultas con más de 35 años de experiencia, tomando diplomados todos los años y actualizándose constantemente en CFDI y reformas fiscales.'
    }
  },
  'diplomado-profesional': {
    id: 'diplomado-profesional',
    nombre: 'Diplomado Profesional – Contabilidad y Fiscal Integral',
    descripcion: 'Programa integral para dominar contabilidad y fiscal de principio a fin con enfoque práctico y aplicado.',
    nivel: 'Diplomado',
    nivelColor: 'bg-indigo-100 text-indigo-700',
    duracion: '20+ horas',
    modalidad: 'En vivo',
    precio: 7999,
    temario: [
      'Contabilidad completa',
      'Fiscal para personas físicas y morales',
      'Talleres prácticos',
      'Casos reales',
      'Análisis financiero',
      'Presupuestos y proyecciones',
      'Auditoría básica',
      'Casos integrales'
    ],
    queAprenderas: [
      'Contabilidad completa de principio a fin',
      'Fiscal para personas físicas y morales',
      'A través de talleres prácticos',
      'A analizar casos reales',
      'Análisis financiero avanzado',
      'A crear presupuestos y proyecciones'
    ],
    paraQuien: [
      'Contadores que buscan formación integral',
      'Administradores fiscales',
      'Profesionales que quieren dominar todo el ámbito',
      'Quienes buscan una formación completa'
    ],
    queIncluye: [
      'Sesiones en vivo con interacción',
      'Grabación de las sesiones',
      'Talleres prácticos',
      'Material descargable completo',
      'Casos reales y ejercicios',
      'Certificado de finalización válido para LinkedIn y CV',
      'Soporte durante el programa'
    ],
    instructor: {
      nombre: 'Contador Certificado',
      descripcion: 'Contador del despacho MG Consultas con más de 35 años de experiencia, tomando diplomados todos los años y actualizándose constantemente en contabilidad y fiscal integral.'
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
                <li className="flex items-start">
                  <span className="bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5 flex-shrink-0">
                    +
                  </span>
                  <span className="text-primary-600 font-medium">temas adicionales</span>
                </li>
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
              MG Consultas que puedes agregar a tu perfil de LinkedIn y a tu CV.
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
