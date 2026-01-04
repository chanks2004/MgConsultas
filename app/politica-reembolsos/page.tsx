export default function PoliticaReembolsos() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Política de Reembolsos</h1>
          <p className="text-xl text-red-50">
            Términos y condiciones para solicitudes de reembolso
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

          <h2 className="heading-2 mb-4">1. Política general</h2>
          <p className="text-body mb-6">
            En MG Consultas, nos comprometemos a proporcionar cursos y asesorías de alta calidad. 
            Entendemos que pueden surgir circunstancias que requieran un reembolso. Esta política 
            establece los términos y condiciones bajo los cuales se pueden solicitar reembolsos.
          </p>

          <h2 className="heading-2 mb-4">2. Reembolsos para cursos</h2>
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="font-semibold mb-4">Cursos grabados</h3>
            <ul className="list-disc list-inside space-y-2 text-body">
              <li>Los reembolsos están disponibles si se solicitan dentro de <strong>7 días</strong> 
              después de la compra</li>
              <li>No debe haber accedido a más del <strong>25% del contenido</strong> del curso</li>
              <li>El reembolso se procesará en un plazo de 5 a 10 días hábiles</li>
              <li>Se reembolsará el monto completo pagado</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="font-semibold mb-4">Cursos en vivo</h3>
            <ul className="list-disc list-inside space-y-2 text-body">
              <li>Los reembolsos están disponibles si se solicitan <strong>antes de la primera 
              sesión en vivo</strong></li>
              <li>Si el curso ya comenzó, el reembolso será proporcional según las sesiones no 
              asistidas</li>
              <li>El reembolso se procesará en un plazo de 5 a 10 días hábiles</li>
            </ul>
          </div>

          <h2 className="heading-2 mb-4">3. Reembolsos para asesorías</h2>
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <ul className="list-disc list-inside space-y-2 text-body">
              <li>Los reembolsos están disponibles si se cancela con al menos <strong>48 horas 
              de anticipación</strong> a la cita programada</li>
              <li>Las cancelaciones con menos de 48 horas no son elegibles para reembolso</li>
              <li>Si MG Consultas cancela la asesoría, se ofrecerá reembolso completo o 
              reagendamiento</li>
              <li>El reembolso se procesará en un plazo de 5 a 10 días hábiles</li>
            </ul>
          </div>

          <h2 className="heading-2 mb-4">4. Cómo solicitar un reembolso</h2>
          <p className="text-body mb-4">
            Para solicitar un reembolso, debe:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-body mb-6">
            <li>Enviar un correo electrónico a contacto@mgconsultas.com.mx</li>
            <li>Incluir su nombre completo y el correo electrónico utilizado para la compra</li>
            <li>Especificar el curso o asesoría para la cual solicita el reembolso</li>
            <li>Proporcionar el número de transacción o comprobante de pago</li>
            <li>Explicar la razón de la solicitud de reembolso</li>
          </ol>

          <h2 className="heading-2 mb-4">5. Procesamiento de reembolsos</h2>
          <p className="text-body mb-4">
            Una vez recibida su solicitud:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Revisaremos su solicitud dentro de 2 días hábiles</li>
            <li>Le notificaremos por correo electrónico si su solicitud es aprobada o rechazada</li>
            <li>Si es aprobada, el reembolso se procesará en 5 a 10 días hábiles</li>
            <li>El reembolso se realizará al mismo método de pago utilizado originalmente</li>
          </ul>

          <h2 className="heading-2 mb-4">6. Casos no elegibles para reembolso</h2>
          <p className="text-body mb-4">
            No se otorgarán reembolsos en los siguientes casos:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Si ha accedido a más del 25% del contenido de un curso grabado</li>
            <li>Si solicita el reembolso después de 7 días de la compra (cursos grabados)</li>
            <li>Si cancela una asesoría con menos de 48 horas de anticipación</li>
            <li>Si ya recibió el certificado de finalización</li>
            <li>Si la solicitud no cumple con los términos de esta política</li>
          </ul>

          <h2 className="heading-2 mb-4">7. Cambios en el contenido</h2>
          <p className="text-body mb-6">
            Nos reservamos el derecho de actualizar, modificar o eliminar contenido de los cursos. 
            Estos cambios no constituyen motivo para reembolso, siempre que el curso siga cumpliendo 
            con su descripción general.
          </p>

          <h2 className="heading-2 mb-4">8. Problemas técnicos</h2>
          <p className="text-body mb-6">
            Si experimenta problemas técnicos que le impiden acceder al contenido, contacte a nuestro 
            equipo de soporte. Trabajaremos para resolver el problema. Si no podemos resolverlo en un 
            plazo razonable, ofreceremos un reembolso completo.
          </p>

          <h2 className="heading-2 mb-4">9. Modificaciones a esta política</h2>
          <p className="text-body mb-6">
            Nos reservamos el derecho de modificar esta política de reembolsos en cualquier momento. 
            Los cambios serán publicados en esta página. Las compras realizadas antes de los cambios 
            estarán sujetas a la política vigente al momento de la compra.
          </p>

          <div className="bg-primary-50 p-6 rounded-lg mt-8">
            <h3 className="font-semibold mb-2">Contacto</h3>
            <p className="text-sm text-gray-700">
              Para solicitar un reembolso o tener dudas sobre esta política, puede contactarnos en:
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Correo:</strong> contacto@mgconsultas.com.mx
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Asunto:</strong> Solicitud de Reembolso
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

