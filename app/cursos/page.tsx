import Link from 'next/link'
import { ClockIcon, AcademicCapIcon } from '@heroicons/react/24/outline'

// Datos de cursos - en producción vendrían de una base de datos
const cursos = [
  {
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
      'Uso inicial del SAT'
    ]
  },
  {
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
      'Contabilidad electrónica básica'
    ]
  },
  {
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
      'Casos prácticos reales'
    ]
  },
  {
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
      'Casos de fiscalización'
    ]
  },
  {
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
      'Casos reales'
    ]
  }
]

export default function Cursos() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Nuestros Cursos</h1>
          <p className="text-xl text-red-50">
            Capacitación contable y fiscal para todos los niveles
          </p>
        </div>
      </section>

      {/* Lista de cursos */}
      <section className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cursos.map((curso) => (
            <div key={curso.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`${curso.nivelColor} px-3 py-1 rounded-full text-sm font-semibold`}>
                    {curso.nivel}
                  </span>
                  <span className="text-sm text-gray-500">{curso.modalidad}</span>
                </div>
                
                <h2 className="heading-3 mb-3">{curso.nombre}</h2>
                <p className="text-gray-600 mb-4">{curso.descripcion}</p>
                
                <div className="mb-4">
                  <h3 className="font-semibold text-sm mb-2">Temario:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {curso.temario.map((tema, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{tema}</span>
                      </li>
                    ))}
                    <li className="text-primary-600 font-medium">+ temas adicionales</li>
                  </ul>
                </div>
                
                <div className="flex items-center justify-between mb-4 pt-4 border-t">
                  <div className="flex items-center text-gray-500">
                    <ClockIcon className="w-5 h-5 mr-2" />
                    <span className="text-sm">{curso.duracion}</span>
                  </div>
                  <div className="text-2xl font-bold text-primary-600">
                    ${curso.precio.toLocaleString('es-MX')} MXN
                  </div>
                </div>
                
                <Link 
                  href={`/cursos/${curso.id}`}
                  className="btn-primary w-full text-center block"
                >
                  Inscribirme
                </Link>
                
                <p className="text-xs text-gray-500 text-center mt-3">
                  Curso con fines educativos
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nota importante */}
      <section className="bg-gray-50 py-12">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <AcademicCapIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h2 className="heading-3 mb-4">Importante</h2>
            <p className="text-body">
              Todos nuestros cursos tienen fines educativos y no sustituyen asesoría fiscal o 
              contable personalizada continua. Los cursos están diseñados para proporcionar 
              conocimientos prácticos que puedas aplicar, pero cada situación es única y puede 
              requerir asesoría personalizada.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
