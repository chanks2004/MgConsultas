# MG Consultas - Sitio Web

Sitio web profesional para MG Consultas, un despacho contable en México especializado en capacitación contable y fiscal.

## Características

- ✅ Diseño profesional y moderno
- ✅ Responsive (optimizado para móvil)
- ✅ Integración con Stripe para pagos
- ✅ Sistema de certificados descargables
- ✅ Calendario para agendar asesorías
- ✅ Páginas legales completas (México)
- ✅ SEO optimizado

## Tecnologías

- **Next.js 14** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Stripe** - Procesamiento de pagos
- **React Calendar** - Calendario de citas
- **jsPDF** - Generación de certificados

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crear un archivo `.env.local` con:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

3. Ejecutar en desarrollo:
```bash
npm run dev
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## Estructura del Proyecto

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página de inicio
│   ├── nosotros/           # Página Nosotros
│   ├── servicios/          # Página Servicios
│   ├── cursos/             # Lista de cursos
│   │   └── [id]/           # Página individual de curso
│   ├── certificados/       # Información sobre certificados
│   ├── agendar-asesoria/   # Calendario de asesorías
│   ├── contacto/           # Formulario de contacto
│   ├── preguntas-frecuentes/ # FAQ
│   ├── aviso-privacidad/   # Aviso de privacidad
│   ├── terminos-condiciones/ # Términos y condiciones
│   ├── disclaimer/         # Disclaimer legal
│   └── politica-reembolsos/ # Política de reembolsos
├── components/
│   ├── Header.tsx          # Navegación
│   ├── Footer.tsx          # Pie de página
│   └── CertificateGenerator.tsx # Generador de certificados
└── public/                 # Archivos estáticos
```

## Páginas Implementadas

### Páginas Principales
- ✅ Home (con todas las secciones requeridas)
- ✅ Nosotros
- ✅ Servicios
- ✅ Cursos (lista y página individual)
- ✅ Certificados
- ✅ Agendar Asesoría
- ✅ Contacto
- ✅ Preguntas Frecuentes

### Páginas Legales
- ✅ Aviso de Privacidad (conforme a LFPDPPP)
- ✅ Términos y Condiciones
- ✅ Disclaimer Legal
- ✅ Política de Reembolsos

## Funcionalidades Pendientes

Para producción, se necesitará:

1. **Backend API** para:
   - Procesar pagos con Stripe
   - Gestionar usuarios y cursos
   - Enviar correos de confirmación
   - Gestionar certificados

2. **Base de datos** para:
   - Almacenar información de cursos
   - Gestionar inscripciones
   - Almacenar certificados emitidos

3. **Integración de calendario** real (Calendly, Google Calendar, etc.)

4. **Sistema de autenticación** para área de miembros

5. **Sistema de progreso** de cursos

## Configuración de Stripe

1. Crear cuenta en [Stripe](https://stripe.com)
2. Obtener claves API (pública y secreta)
3. Configurar webhooks para confirmación de pagos
4. Configurar productos y precios en Stripe Dashboard

## Notas Importantes

- Los cursos tienen fines educativos
- Los certificados son de finalización, no oficiales
- No se usan términos como "oficial", "avalado por SAT", etc.
- El sitio cumple con la legislación mexicana de protección de datos

## Licencia

Propiedad de MG Consultas. Todos los derechos reservados.

# MgConsultas
