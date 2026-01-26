# Configuración de Stripe para Pagos

## Pasos para configurar Stripe

### 1. Crear cuenta en Stripe

1. Ve a [https://stripe.com](https://stripe.com)
2. Crea una cuenta o inicia sesión
3. Completa la información de tu negocio

### 2. Obtener las claves API

1. Ve al [Dashboard de Stripe](https://dashboard.stripe.com)
2. Navega a **Developers > API keys**
3. Copia las siguientes claves:
   - **Publishable key** (empieza con `pk_test_` para modo test)
   - **Secret key** (empieza con `sk_test_` para modo test)

### 3. Configurar variables de entorno

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Agrega las siguientes variables:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_tu_clave_aqui
STRIPE_SECRET_KEY=sk_test_tu_clave_aqui
STRIPE_WEBHOOK_SECRET=whsec_tu_webhook_secret_aqui
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Importante:** 
- En desarrollo, usa las claves de **test mode**
- En producción, usa las claves de **live mode**
- Nunca compartas tus claves secretas públicamente

### 4. Configurar Webhook (Para producción)

Los webhooks permiten que Stripe notifique a tu aplicación cuando ocurren eventos importantes (pagos exitosos, fallidos, etc.).

#### En desarrollo local:

1. Instala Stripe CLI: [https://stripe.com/docs/stripe-cli](https://stripe.com/docs/stripe-cli)
2. Ejecuta: `stripe listen --forward-to localhost:3000/api/webhook`
3. Copia el webhook secret que se muestra (empieza con `whsec_`)
4. Agrega ese secret a tu `.env.local`

#### En producción:

1. Ve a [Stripe Dashboard > Webhooks](https://dashboard.stripe.com/webhooks)
2. Click en "Add endpoint"
3. URL del endpoint: `https://tudominio.com/api/webhook`
4. Selecciona los eventos a escuchar:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
5. Copia el "Signing secret" y agrégalo a tus variables de entorno

### 5. Probar los pagos

#### Modo Test:

Stripe proporciona tarjetas de prueba:

- **Pago exitoso:** `4242 4242 4242 4242`
- **Pago rechazado:** `4000 0000 0000 0002`
- **Requiere autenticación:** `4000 0025 0000 3155`

Usa cualquier:
- Fecha de expiración futura
- CVC de 3 dígitos
- Código postal válido

### 6. Monitorear pagos

- Ve a [Stripe Dashboard > Payments](https://dashboard.stripe.com/payments) para ver todos los pagos
- En modo test, verás pagos de prueba
- En modo live, verás pagos reales

## Estructura de la integración

### Endpoints creados:

1. **`/api/checkout`** - Crea un PaymentIntent para iniciar el pago
2. **`/api/webhook`** - Recibe notificaciones de Stripe sobre eventos de pago
3. **`/api/payment-status`** - Verifica el estado de un pago

### Flujo de pago:

1. Usuario selecciona un curso y va a `/pago?curso=curso-id`
2. Se crea un PaymentIntent en el backend
3. Usuario ingresa información de pago
4. Stripe procesa el pago
5. Webhook notifica el resultado
6. Usuario es redirigido a `/pago-exitoso`

## Próximos pasos (Opcional)

Para una implementación completa, considera:

1. **Base de datos:** Guardar información de compras y usuarios
2. **Envío de correos:** Confirmación automática al completar el pago
3. **Acceso a cursos:** Dar acceso al curso después del pago exitoso
4. **Gestión de usuarios:** Sistema de autenticación y área de miembros
5. **Certificados automáticos:** Generar certificados al completar cursos

## Soporte

- [Documentación de Stripe](https://stripe.com/docs)
- [Stripe Testing](https://stripe.com/docs/testing)
- [Stripe Webhooks](https://stripe.com/docs/webhooks)

