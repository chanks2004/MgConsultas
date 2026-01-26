# Configuración de Google Calendar

Esta guía te ayudará a configurar la integración con Google Calendar para que las asesorías se agreguen automáticamente.

## Pasos para configurar

### 1. Crear un proyecto en Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Anota el **Project ID** (lo necesitarás después)

### 2. Habilitar Google Calendar API

1. En Google Cloud Console, ve a **APIs & Services > Library**
2. Busca "Google Calendar API"
3. Haz clic en "Enable"

### 3. Crear una Service Account

1. Ve a **APIs & Services > Credentials**
2. Haz clic en **Create Credentials > Service Account**
3. Completa:
   - **Service account name**: `mg-consultas-calendar` (o el nombre que prefieras)
   - **Service account ID**: se genera automáticamente
   - Haz clic en **Create and Continue**
4. En **Grant this service account access to project**:
   - Role: **Editor** (o **Calendar Admin**)
   - Haz clic en **Continue** y luego **Done**

### 4. Crear y descargar la clave JSON

1. En la lista de Service Accounts, haz clic en la que acabas de crear
2. Ve a la pestaña **Keys**
3. Haz clic en **Add Key > Create new key**
4. Selecciona **JSON** y haz clic en **Create**
5. Se descargará un archivo JSON - **guárdalo de forma segura**

### 5. Compartir el calendario con la Service Account

1. Abre el archivo JSON descargado
2. Copia el valor de `client_email` (algo como `mg-consultas-calendar@tu-proyecto.iam.gserviceaccount.com`)
3. Ve a [Google Calendar](https://calendar.google.com/)
4. Asegúrate de estar usando el calendario de `contactomgconsultas@gmail.com`
5. Haz clic en los **3 puntos** junto a "Mi calendario" (o el nombre de tu calendario)
6. Selecciona **Configuración y uso compartido**
7. En **Compartir con personas específicas**, haz clic en **Agregar personas**
8. Pega el email de la Service Account
9. Selecciona el permiso: **Hacer cambios en los eventos**
10. Haz clic en **Enviar**

### 6. Obtener el Calendar ID

1. En la configuración del calendario, desplázate hacia abajo
2. En **Integrar calendario**, encontrarás el **Calendar ID**
3. Copia este ID (normalmente es el email del calendario o algo como `contactomgconsultas@gmail.com`)

### 7. Configurar variables de entorno

Abre el archivo JSON que descargaste y agrega estas variables a tu `.env.local`:

```env
# Google Calendar Configuration
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@tu-proyecto.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_PROJECT_ID=tu-project-id
GOOGLE_CALENDAR_ID=contactomgconsultas@gmail.com
```

**Importante:**
- El `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` debe incluir los `\n` literales (saltos de línea)
- Si copias y pegas la clave, asegúrate de mantener el formato exacto
- En algunos casos, necesitarás escapar las comillas dobles

### 8. Verificar la configuración

Una vez configurado, cuando se complete un pago de asesoría:

1. Se creará automáticamente un evento en Google Calendar
2. El evento incluirá:
   - Título: "Asesoría Contable - [Nombre del cliente]"
   - Descripción con información del cliente
   - Link de Google Meet para la videollamada
   - Recordatorios (1 día antes y 30 minutos antes)
   - Invitados: cliente y contactomgconsultas@gmail.com

## Solución de problemas

### Error: "Calendar not found"
- Verifica que el `GOOGLE_CALENDAR_ID` sea correcto
- Asegúrate de haber compartido el calendario con la Service Account

### Error: "Insufficient permissions"
- Verifica que la Service Account tenga permisos de "Editor" o "Calendar Admin"
- Verifica que el calendario esté compartido con la Service Account

### Error: "Invalid credentials"
- Verifica que las variables de entorno estén correctamente configuradas
- Asegúrate de que el `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` tenga el formato correcto con `\n`

### Los eventos no se crean
- Revisa los logs del servidor para ver errores específicos
- Verifica que el webhook de Stripe esté funcionando correctamente
- Asegúrate de que la API de Google Calendar esté habilitada

## Notas importantes

- Los eventos se crean automáticamente cuando Stripe confirma el pago exitoso
- Se crea un link de Google Meet automáticamente para cada asesoría
- El cliente y contactomgconsultas@gmail.com recibirán invitaciones al evento
- Los recordatorios se enviarán automáticamente según la configuración

