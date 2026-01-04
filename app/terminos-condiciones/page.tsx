export default function TerminosCondiciones() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Términos y Condiciones</h1>
          <p className="text-xl text-red-50">
            Términos de uso de nuestros servicios
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="mb-8">
            <p className="text-gray-600 mb-4">
              <strong>Última actualización:</strong> {new Date().toLocaleDateString('es-MX', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          <h2 className="heading-2 mb-4">1. Aceptación de los términos</h2>
          <p className="text-body mb-6">
            Al acceder y utilizar el sitio web de MG Consultas y nuestros servicios, usted acepta 
            estar sujeto a estos términos y condiciones. Si no está de acuerdo con alguno de estos 
            términos, no debe utilizar nuestros servicios.
          </p>

          <h2 className="heading-2 mb-4">2. Uso del sitio</h2>
          <p className="text-body mb-4">
            Usted se compromete a utilizar nuestro sitio web y servicios de manera legal y ética. 
            Está prohibido:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Utilizar el sitio para fines ilegales o no autorizados</li>
            <li>Compartir, copiar o distribuir el contenido de los cursos sin autorización</li>
            <li>Intentar acceder a áreas restringidas del sitio</li>
            <li>Interferir con el funcionamiento del sitio</li>
            <li>Usar información de otros usuarios sin autorización</li>
          </ul>

          <h2 className="heading-2 mb-4">3. Pagos</h2>
          <p className="text-body mb-4">
            Todos los pagos se procesan de forma segura mediante Stripe. Al realizar un pago, 
            usted acepta:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Proporcionar información de pago precisa y actualizada</li>
            <li>Autorizar el cargo a su método de pago</li>
            <li>Que los precios están en pesos mexicanos (MXN)</li>
            <li>Que los precios pueden cambiar sin previo aviso, pero no afectarán compras ya realizadas</li>
          </ul>

          <h2 className="heading-2 mb-4">4. Acceso a cursos</h2>
          <p className="text-body mb-4">
            Una vez completado el pago:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Recibirá acceso al curso según la modalidad (en vivo o grabado)</li>
            <li>Para cursos grabados, tendrá acceso ilimitado</li>
            <li>Para cursos en vivo, recibirá información sobre las sesiones programadas</li>
            <li>El acceso es personal e intransferible</li>
            <li>No puede compartir su acceso con terceros</li>
          </ul>

          <h2 className="heading-2 mb-4">5. Certificados</h2>
          <p className="text-body mb-6">
            Los certificados de finalización se emiten al completar exitosamente un curso. Estos 
            certificados son de finalización con fines educativos, respaldados por MG Consultas. 
            No son certificados oficiales gubernamentales y no están avalados por el SAT, la SEP 
            ni ninguna institución gubernamental.
          </p>

          <h2 className="heading-2 mb-4">6. Asesorías</h2>
          <p className="text-body mb-4">
            Las asesorías tienen las siguientes características:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Se realizan en línea mediante videollamada</li>
            <li>Tienen un enfoque educativo y preventivo</li>
            <li>No sustituyen asesoría fiscal personalizada continua</li>
            <li>El pago debe realizarse antes de confirmar la cita</li>
            <li>Las cancelaciones están sujetas a nuestra política de reembolsos</li>
          </ul>

          <h2 className="heading-2 mb-4">7. Propiedad intelectual</h2>
          <p className="text-body mb-6">
            Todo el contenido del sitio web, incluyendo pero no limitado a textos, gráficos, 
            logotipos, imágenes, videos y cursos, es propiedad de MG Consultas y está protegido 
            por leyes de propiedad intelectual. No está permitido copiar, distribuir, modificar 
            o crear obras derivadas sin autorización escrita.
          </p>

          <h2 className="heading-2 mb-4">8. Responsabilidad limitada</h2>
          <p className="text-body mb-6">
            MG Consultas proporciona los cursos y asesorías con fines educativos. No garantizamos 
            resultados específicos ni asumimos responsabilidad por decisiones tomadas basándose 
            en la información proporcionada. Cada situación es única y puede requerir asesoría 
            personalizada adicional.
          </p>

          <h2 className="heading-2 mb-4">9. Modificaciones</h2>
          <p className="text-body mb-6">
            Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. 
            Los cambios serán publicados en esta página. El uso continuado de nuestros servicios 
            después de los cambios constituye su aceptación de los nuevos términos.
          </p>

          <h2 className="heading-2 mb-4">10. Ley aplicable</h2>
          <p className="text-body mb-6">
            Estos términos y condiciones se rigen por las leyes de México. Cualquier disputa 
            será resuelta en los tribunales competentes de México.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg mt-8">
            <h3 className="font-semibold mb-2">Contacto</h3>
            <p className="text-sm text-gray-700">
              Para cualquier duda sobre estos términos y condiciones, puede contactarnos en:
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Correo:</strong> contacto@mgconsultas.com.mx
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

