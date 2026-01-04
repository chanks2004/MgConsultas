import { AcademicCapIcon, ShieldCheckIcon, LightBulbIcon, HeartIcon } from '@heroicons/react/24/outline'
import Logo from '@/components/Logo'

export default function Nosotros() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Nosotros</h1>
          <p className="text-xl text-red-50">
            Conoce más sobre MG Consultas y nuestro compromiso con tu educación contable
          </p>
        </div>
      </section>

      {/* Quién es MG Consultas */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 flex justify-center">
            <Logo variant="default" size="md" showTagline={true} />
          </div>
          <h2 className="heading-2 mb-6">Quién es MG Consultas</h2>
          <div className="text-body space-y-4">
            <p>
              MG Consultas es un despacho contable privado establecido en México, especializado en 
              brindar capacitación contable y fiscal de alta calidad. Nuestro objetivo es hacer que 
              la contabilidad y las obligaciones fiscales sean accesibles y comprensibles para todos.
            </p>
            <p>
              Creemos que el conocimiento contable no debe ser exclusivo de los profesionales. 
              Por eso, ofrecemos cursos y asesorías diseñadas para personas físicas, emprendedores, 
              freelancers y pequeñas empresas que buscan entender y cumplir correctamente con sus 
              obligaciones fiscales.
            </p>
          </div>
        </div>
      </section>

      {/* Misión, Visión, Valores */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Misión */}
            <div>
              <LightBulbIcon className="w-12 h-12 text-primary-600 mb-4" />
              <h2 className="heading-3 mb-4">Misión</h2>
              <p className="text-body">
                Proporcionar capacitación contable y fiscal clara, práctica y profesional que 
                empodere a las personas para entender, cumplir y optimizar sus obligaciones 
                fiscales, mediante cursos y asesorías impartidas por contadores preparados.
              </p>
            </div>

            {/* Visión */}
            <div>
              <AcademicCapIcon className="w-12 h-12 text-primary-600 mb-4" />
              <h2 className="heading-3 mb-4">Visión</h2>
              <p className="text-body">
                Ser el referente en México en capacitación contable y fiscal accesible, 
                reconocido por la calidad de nuestros cursos y la confianza que generamos 
                en nuestros estudiantes y clientes.
              </p>
            </div>
          </div>

          {/* Valores */}
          <div className="mt-12">
            <h2 className="heading-2 mb-8 text-center">Nuestros Valores</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <ShieldCheckIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Profesionalismo</h3>
                <p className="text-gray-600">
                  Todos nuestros cursos y asesorías son impartidos por contadores certificados 
                  y preparados en México.
                </p>
              </div>
              <div className="text-center">
                <HeartIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Claridad</h3>
                <p className="text-gray-600">
                  Utilizamos un lenguaje claro y accesible, evitando jerga técnica innecesaria 
                  para que todos puedan entender.
                </p>
              </div>
              <div className="text-center">
                <LightBulbIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Práctica</h3>
                <p className="text-gray-600">
                  Nuestros cursos están diseñados para ser prácticos y aplicables a situaciones 
                  reales del día a día.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Experiencia del Despacho</h2>
          <div className="text-body space-y-4">
            <p>
              MG Consultas cuenta con más de 30 años de experiencia en el ámbito contable y fiscal en México. 
              Nuestro equipo está formado por contadores públicos certificados con amplio conocimiento 
              en las normativas del SAT y la legislación fiscal mexicana.
            </p>
            <p>
              Hemos ayudado a cientos de personas y empresas a entender y cumplir correctamente con 
              sus obligaciones fiscales, siempre con un enfoque educativo y preventivo.
            </p>
          </div>
        </div>
      </section>

      {/* Enfoque educativo */}
      <section className="bg-primary-50 py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-2 mb-6">Nuestro Enfoque Educativo y Profesional</h2>
            <p className="text-body mb-6">
              En MG Consultas, creemos que la mejor manera de cumplir con las obligaciones fiscales 
              es entendiéndolas. Por eso, nuestro enfoque es principalmente educativo. No solo te 
              decimos qué hacer, te explicamos por qué y cómo hacerlo correctamente.
            </p>
            <p className="text-body">
              Todos nuestros cursos y asesorías están diseñados para que adquieras conocimientos 
              prácticos que puedas aplicar de inmediato. Utilizamos ejemplos reales, casos prácticos 
              y un lenguaje claro que facilita el aprendizaje.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

