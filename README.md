# CREARE, sitio web

Web pública de CREARE: Inicio, Nosotros, Fertilidad, Ginecología y Obstetricia.
Next.js, TypeScript, Tailwind CSS, Sanity y Docker.

> Este repositorio es público. No subas claves, datos del servidor ni documentos internos.

## Empezar

Con Docker:

```bash
cp .env.example .env
docker compose -f compose.dev.yml up --build
```

O con Node 24 y pnpm: `pnpm install` y `pnpm dev`. En ambos casos, abre http://localhost:3000.

Sin Sanity configurado, la web usa los textos iniciales de `src/content`.

## Vista previa y producción

La misma imagen de Docker sirve para las dos. Cambia con `SITE_ENV` en el `.env` del servidor:

| `SITE_ENV` | Qué hace |
| --- | --- |
| `preview` | Avisa que es una vista previa, muestra el contenido provisional y pide a los buscadores que no indexen. |
| `production` | Oculta textos “por confirmar”, cifras y especialistas sin confirmar, testimonios sin autorización, logotipos vacíos y preguntas sin respuesta. |

Después de cambiar el `.env`: `docker compose up -d`.

## Sanity

1. Crea un proyecto en [sanity.io/manage](https://www.sanity.io/manage) con un conjunto de datos **público** llamado `production`.
2. En **API > CORS origins**, agrega `http://localhost:3000` y el dominio de la web, con credenciales permitidas.
3. En **API > Tokens**, crea un token con permiso de edición.
4. Pon `SANITY_PROJECT_ID` y `SANITY_WRITE_TOKEN` en tu `.env` local y ejecuta `pnpm seed`. Copia los textos y fotos del diseño, y no modifica documentos que ya existen.
5. Entra a `/studio` para editar.

Los cambios publicados se ven en un minuto, aproximadamente. Para que sean inmediatos, crea un webhook en **API > Webhooks**:

- URL: `https://TU-DOMINIO/api/revalidate`, método `POST`
- Eventos: crear, actualizar y borrar
- Secreto: el mismo valor de `SANITY_WEBHOOK_SECRET`

Como el conjunto de datos es público, cualquiera puede consultar lo publicado, incluso lo que la web oculta. No guardes ahí datos de pacientes ni testimonios sin autorización.

## Desplegar en el VPS

Requisitos: Docker con Compose 2.24 o superior y un dominio que apunte al servidor.

### Preparar el servidor (una vez)

1. Crea una carpeta, por ejemplo `/srv/creare-web`, y dentro un `.env` basado en `.env.example`.
2. Crea un usuario que pueda usar Docker y escribir en esa carpeta, con una clave SSH solo para desplegar.
3. Elige el proxy:
   - **El servidor ya tiene Nginx, Traefik u otro:** apúntalo a `127.0.0.1:3000`.
   - **No tiene ninguno:** pon `SITE_DOMAIN` en el `.env` y, tras el primer despliegue, ejecuta `docker compose --profile proxy up -d`. Caddy obtiene el certificado HTTPS.

### Activar el despliegue automático

En GitHub, **Settings > Secrets and variables > Actions**:

| Secreto | Valor |
| --- | --- |
| `VPS_HOST` | Dirección del servidor |
| `VPS_USER` | Usuario de despliegue |
| `VPS_PATH` | Carpeta, por ejemplo `/srv/creare-web` |
| `VPS_SSH_KEY` | Clave privada de despliegue |
| `VPS_KNOWN_HOSTS` | Salida de `ssh-keyscan -p PUERTO SERVIDOR`, comprobada con la huella del servidor |
| `VPS_PORT` | Opcional; 22 si no se indica |

Luego crea la **variable** `DEPLOY_ENABLED` con el valor `true`. Desde ese momento, cada cambio en `main` se revisa, se construye y se publica en el servidor.

### Volver a una versión anterior

Cada versión se guarda con el identificador de su commit:

```bash
IMAGE_TAG=IDENTIFICADOR_DEL_COMMIT docker compose up -d --no-build web
```

### Desplegar a mano

Con el repositorio clonado en el servidor: `docker compose up -d --build web`.

## Dónde está cada cosa

```
src/app/(site)    páginas públicas
src/app/studio    panel de edición de Sanity
src/app/api       estado del servidor y aviso de publicación
src/components    secciones y piezas de interfaz
src/content       textos iniciales y tipos
src/sanity        campos del panel y consulta
scripts           carga inicial de Sanity
```

Si más adelante se construye un portal de pacientes, debe ser otra aplicación, con su propia base de datos.

## Antes de publicar

- Confirmar especialistas, CMP y RNE, horario, redes, cifras, convenios y lugar de los procedimientos.
- Aprobar con el equipo médico los textos clínicos y las preguntas sin respuesta.
- Publicar la política de privacidad y los documentos legales, y enlazarlos en el pie.
- Reemplazar las fotos de muestra.
