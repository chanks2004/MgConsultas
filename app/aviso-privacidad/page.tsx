export default function AvisoPrivacidad() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Aviso de Privacidad</h1>
          <p className="text-xl text-red-50">
            Conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares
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

          <h2 className="heading-2 mb-4">1. Responsable del tratamiento de datos</h2>
          <p className="text-body mb-6">
            MG Consultas, con domicilio en México, es responsable del tratamiento de sus datos 
            personales. Para cualquier asunto relacionado con el tratamiento de sus datos personales, 
            puede contactarnos en: contacto@mgconsultas.com.mx
          </p>

          <h2 className="heading-2 mb-4">2. Datos personales que recabamos</h2>
          <p className="text-body mb-4">
            Recabamos los siguientes datos personales:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Nombre completo</li>
            <li>Correo electrónico</li>
            <li>Número de teléfono</li>
            <li>Información de pago (procesada de forma segura por Stripe)</li>
            <li>Información sobre los cursos en los que se inscribe</li>
            <li>Información sobre las asesorías que agenda</li>
          </ul>

          <h2 className="heading-2 mb-4">3. Finalidad del tratamiento</h2>
          <p className="text-body mb-4">
            Sus datos personales serán utilizados para las siguientes finalidades:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li>Procesar su inscripción a cursos</li>
            <li>Agendar y confirmar asesorías</li>
            <li>Procesar pagos</li>
            <li>Enviar certificados de finalización</li>
            <li>Enviar información sobre nuestros servicios</li>
            <li>Responder a sus consultas y solicitudes</li>
            <li>Cumplir con obligaciones legales</li>
          </ul>

          <h2 className="heading-2 mb-4">4. Transferencia de datos</h2>
          <p className="text-body mb-6">
            Sus datos personales pueden ser compartidos con proveedores de servicios que nos ayudan 
            a operar nuestro sitio web y procesar pagos, como Stripe. Estos proveedores están 
            obligados a mantener la confidencialidad de sus datos y solo pueden usarlos para los 
            fines para los que fueron contratados.
          </p>

          <h2 className="heading-2 mb-4">5. Derechos ARCO</h2>
          <p className="text-body mb-4">
            Usted tiene derecho a:
          </p>
          <ul className="list-disc list-inside space-y-2 text-body mb-6">
            <li><strong>Acceder</strong> a sus datos personales</li>
            <li><strong>Rectificar</strong> sus datos personales si son inexactos o incompletos</li>
            <li><strong>Cancelar</strong> sus datos personales cuando considere que no están siendo 
            utilizados conforme a los principios, deberes y obligaciones previstos en la ley</li>
            <li><strong>Oponerse</strong> al tratamiento de sus datos personales para fines específicos</li>
          </ul>
          <p className="text-body mb-6">
            Para ejercer sus derechos ARCO, puede contactarnos en: contacto@mgconsultas.com.mx
          </p>

          <h2 className="heading-2 mb-4">6. Medidas de seguridad</h2>
          <p className="text-body mb-6">
            Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos 
            personales contra acceso no autorizado, alteración, divulgación o destrucción.
          </p>

          <h2 className="heading-2 mb-4">7. Cookies</h2>
          <p className="text-body mb-6">
            Nuestro sitio web utiliza cookies para mejorar su experiencia. Puede configurar su 
            navegador para rechazar cookies, aunque esto puede afectar algunas funcionalidades 
            del sitio.
          </p>

          <h2 className="heading-2 mb-4">8. Cambios al aviso de privacidad</h2>
          <p className="text-body mb-6">
            Nos reservamos el derecho de modificar este aviso de privacidad en cualquier momento. 
            Los cambios serán publicados en esta página con la fecha de última actualización.
          </p>

          <h2 className="heading-2 mb-4">9. Consentimiento</h2>
          <p className="text-body mb-6">
            Al utilizar nuestros servicios y proporcionar sus datos personales, usted consiente 
            el tratamiento de sus datos conforme a este aviso de privacidad.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg mt-8">
            <h3 className="font-semibold mb-2">Contacto</h3>
            <p className="text-sm text-gray-700">
              Para cualquier duda sobre este aviso de privacidad o para ejercer sus derechos ARCO, 
              puede contactarnos en:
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

