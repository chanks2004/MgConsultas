export default function Disclaimer() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Disclaimer Legal</h1>
          <p className="text-xl text-red-50">
            Información importante sobre nuestros servicios
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-8">
            <h2 className="heading-2 mb-4 text-yellow-900">⚠️ Aviso Importante</h2>
            <p className="text-body text-gray-800 mb-4">
              <strong>
                Los cursos y contenidos ofrecidos por MG Consultas tienen fines educativos y 
                no sustituyen asesoría fiscal o contable personalizada.
              </strong>
            </p>
          </div>

          <div className="prose prose-lg">
            <h2 className="heading-2 mb-4">Naturaleza de nuestros servicios</h2>
            <p className="text-body mb-6">
              MG Consultas es un despacho contable privado que ofrece cursos y asesorías con 
              fines educativos. Nuestros servicios están diseñados para proporcionar conocimientos 
              generales sobre contabilidad y temas fiscales en México.
            </p>

            <h2 className="heading-2 mb-4">Limitaciones</h2>
            <p className="text-body mb-4">
              Es importante entender que:
            </p>
            <ul className="list-disc list-inside space-y-2 text-body mb-6">
              <li>Nuestros cursos proporcionan información general y educativa</li>
              <li>Cada situación contable y fiscal es única</li>
              <li>La información proporcionada puede no ser aplicable a todos los casos</li>
              <li>Los cambios en la legislación fiscal pueden afectar la vigencia de la información</li>
              <li>No garantizamos resultados específicos</li>
            </ul>

            <h2 className="heading-2 mb-4">No sustituyen asesoría personalizada</h2>
            <p className="text-body mb-6">
              Nuestros cursos y asesorías <strong>no sustituyen</strong> una asesoría fiscal o 
              contable personalizada continua, especialmente para:
            </p>
            <ul className="list-disc list-inside space-y-2 text-body mb-6">
              <li>Casos complejos o situaciones específicas</li>
              <li>Situaciones que requieren seguimiento permanente</li>
              <li>Empresas con estructuras corporativas complejas</li>
              <li>Casos que involucren múltiples jurisdicciones</li>
              <li>Situaciones que requieran representación ante autoridades fiscales</li>
            </ul>

            <h2 className="heading-2 mb-4">Certificados</h2>
            <p className="text-body mb-6">
              Los certificados de finalización emitidos por MG Consultas son certificados de 
              finalización con fines educativos. <strong>NO son certificados oficiales 
              gubernamentales</strong> y no están:
            </p>
            <ul className="list-disc list-inside space-y-2 text-body mb-6">
              <li>Avalados por el SAT (Servicio de Administración Tributaria)</li>
              <li>Reconocidos por la SEP (Secretaría de Educación Pública)</li>
              <li>Emitidos por ninguna institución gubernamental</li>
              <li>Considerados títulos profesionales o técnicos</li>
            </ul>

            <h2 className="heading-2 mb-4">Responsabilidad</h2>
            <p className="text-body mb-6">
              MG Consultas no se hace responsable de:
            </p>
            <ul className="list-disc list-inside space-y-2 text-body mb-6">
              <li>Decisiones tomadas basándose únicamente en la información de nuestros cursos</li>
              <li>Consecuencias derivadas de la aplicación de la información proporcionada</li>
              <li>Cambios en la legislación fiscal después de la publicación del contenido</li>
              <li>Interpretaciones incorrectas de la información proporcionada</li>
            </ul>

            <h2 className="heading-2 mb-4">Recomendación</h2>
            <p className="text-body mb-6">
              Recomendamos encarecidamente que, para situaciones específicas o complejas, consulte 
              con un contador público certificado que pueda proporcionar asesoría personalizada 
              continua adaptada a su situación particular.
            </p>

            <div className="bg-primary-50 p-6 rounded-lg mt-8">
              <h3 className="font-semibold mb-2">Contacto</h3>
              <p className="text-sm text-gray-700">
                Si tiene dudas sobre la aplicabilidad de nuestros servicios a su situación 
                específica, puede contactarnos en:
              </p>
              <p className="text-sm text-gray-700 mt-2">
                <strong>Correo:</strong> contacto@mgconsultas.com.mx
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

