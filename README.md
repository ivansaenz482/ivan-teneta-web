# NovaSystec — Página Web Profesional

Sitio web profesional de **NovaSystec** (Ingeniería en Tecnología de la Información),
con tienda virtual, panel de administración en la nube, sincronización entre dispositivos
y publicación automática en **Railway**.

🌐 Web: **https://web.novasystec.pro**

> `novasystec.pro` (raíz) y `esmotorparts.novasystec.pro` siguen apuntando a sus respectivos
> servicios de Railway; esta web vive en el subdominio `web.novasystec.pro`.

## ✨ Funcionalidades

- **Landing profesional**: héroe, servicios, tecnologías, galería, quiénes somos, misión y contacto.
- **Planes y paquetes**: cuatro planes (facturación, contabilidad, web y app/sistema a medida)
  con precios referenciales de lanzamiento en USD para Ecuador/Guayaquil y botón directo a
  WhatsApp para cada uno.
- **Cómo trabajamos**: proceso en cuatro pasos (conversación, propuesta, implementación y acompañamiento).
- **Preguntas frecuentes**: acordeón con respuestas y datos estructurados `FAQPage` para SEO.
- **Tienda virtual**: productos con categorías, filtros, precios referenciales, etiquetas e
  imágenes propias, con pedido directo por WhatsApp.
- **Formulario de contacto**: arma el mensaje y abre WhatsApp listo para enviar.
- **Barra móvil de acción**: botones fijos de llamada y WhatsApp en celulares.
- **Páginas legales**: Política de privacidad (`#privacidad`) y Términos y condiciones (`#terminos`).
- **Panel de administración** (`#admin`): dashboard con estadísticas, gestión de productos,
  categorías, redes sociales y logo. Protegido con contraseña.
- **Sincronización en la nube**: el contenido de la tienda se guarda en **Firebase Firestore**
  y las imágenes en Firestore (`product_images`), por lo que se actualizan para todos los visitantes.
- **Estadísticas en la nube**: visitas, vistas de productos, clics en “Pedir” y clics a WhatsApp
  se acumulan por separado para que las visitas nunca borren los cambios del administrador.
  El dashboard se actualiza automáticamente cada 20 segundos (y al volver a la pestaña), cuenta
  cada sesión de navegador como una visita y **no registra métricas desde localhost/desarrollo,
  solo desde el sitio publicado**.
- **Ventas confirmadas**: se registran manualmente desde el panel (producto y monto) y se
  muestran aparte de los “Clics en Pedir”, que son solo intentos de contacto. También hay un
  botón para **reiniciar estadísticas** con confirmación.
- **Google Analytics 4 (opcional)**: se carga solo en producción con `VITE_GA_MEASUREMENT_ID`
  o el `measurementId` de `firebaseConfig.ts`. Para desactivarlo, define
  `VITE_GA_MEASUREMENT_ID` como cadena vacía en Railway y vuelve a desplegar.
- **Marca y SEO**: logo propio, favicon, imagen Open Graph, `robots.txt`, `sitemap.xml`,
  datos estructurados JSON-LD y etiquetas canonical para `web.novasystec.pro`.
- **Código QR**: tarjeta imprimible con el logo de la marca que enlaza a `https://web.novasystec.pro`.

## 🛠️ Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/) (Firestore)
- [Framer Motion](https://motion.dev/) + [GSAP](https://gsap.com/)
- [lucide-react](https://lucide.dev/) (iconos)

## 🚀 Desarrollo

```bash
npm install     # instala dependencias
npm run dev     # servidor local
npm run build   # build de producción
npm start       # sirve dist en el puerto PORT (por defecto 8080, para Railway)
npm run lint    # linter (oxlint)
```

## 🎨 Skills de diseño instaladas

El proyecto incluye skills para agentes en `.agents/skills/` (OpenCode las detecta automáticamente):

- **Taste Skill** (`design-taste-frontend`, `taste-copywriting`) de
  [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill).
- **Emil Kowalski Skills** (animación, diseño de interfaces, rendimiento, móvil, revisión)
  de [emilkowalski/skills](https://github.com/emilkowalski/skills).

Para actualizarlas:

```bash
npx skills@latest update
```

## 📦 Publicación en Railway + subdominio web.novasystec.pro

El proyecto incluye `railway.json` y `server.mjs` para servir la carpeta `dist` en el puerto
que Railway asigna (`PORT`, por defecto `8080`), con fallback de SPA y cabeceras de caché/seguridad.
**Importante:** sube los cambios a GitHub antes de desplegar; Railway construye desde el repositorio.

1. Sube el repositorio a GitHub y entra a [railway.app](https://railway.app).
2. **New Project → Deploy from GitHub repo** y selecciona este repositorio.
3. Railway usa Nixpacks (Node 22), ejecuta `npm run build` y arranca con `npm start`
   (`node server.mjs`).
4. En el servicio de Railway entra a **Settings → Networking → Public Networking → Custom Domain**
   y escribe `web.novasystec.pro`. Railway te mostrará el destino CNAME
   (algo como `xxxxxxxx.up.railway.app`) y, si lo pide, un registro TXT de verificación.
5. En **Cloudflare → DNS → Registros** de `novasystec.pro` agrega:
   - Tipo: **CNAME**
   - Nombre / Host: `web`
   - Destino / Answer: el valor `*.up.railway.app` que te dio Railway
   - TTL: Auto
   - Proxy: **DNS only** (nube gris) mientras Railway valida el dominio y emite el HTTPS.
   - Si Railway muestra un TXT de verificación (ej. `_railway-verify.web`), agrégalo tal cual.

   > No toques los registros existentes: `ALIAS @ → …up.railway.app` (novasystec.pro),
   > `CNAME esmotorparts → …up.railway.app` ni sus TXT de verificación.

6. Cuando Railway verifique el dominio y emita el certificado, la web queda disponible en
   **https://web.novasystec.pro**. Cada push a `main` se publica solo.

> **Importante:** las URLs canónicas, Open Graph, sitemap, JSON-LD, QR y el pie de página ya
> apuntan a `https://web.novasystec.pro/`. Si algún día cambias de subdominio, actualiza
> `PROFILE.domain` en `src/data.ts`, las URLs de `index.html`, `public/robots.txt`,
> `public/sitemap.xml` y vuelve a generar `public/og-image.jpg`.

### Opción alternativa — Vercel o GitHub Pages

- **Vercel:** el repo conserva `vercel.json`. Si lo publicas ahí, agrega `web.novasystec.pro`
  en **Settings → Domains** y crea en Cloudflare un CNAME `web → cname.vercel-dns.com` (DNS only).
- **GitHub Pages:** conserva `.github/workflows/deploy.yml`; para dominio propio necesitarías
  `public/CNAME` con `web.novasystec.pro`.

## 🔐 Configuración de Firebase

> El proyecto de Firebase se llama `ivan-teneta-web` por razones históricas. **No lo renombres**:
> ahí están tus productos, imágenes y estadísticas actuales. La marca visible ya es NovaSystec.

1. En la consola de [Firebase](https://console.firebase.google.com/) abre el proyecto
   `ivan-teneta-web` (plan gratuito **Spark**, sin tarjeta).
2. Verifica que **Firestore Database** esté habilitado.
3. La configuración web ya está en `src/lib/firebaseConfig.ts`.
4. Las reglas están en `firestore.rules` (**Firestore → Rules**).

> **Imágenes sin costo:** las imágenes de los productos y el logo se guardan como
> documentos en Firestore (`product_images`), NO en Firebase Storage.

### Editar planes, FAQ y portafolio

- Los **planes** y las **preguntas frecuentes** están en `src/data.ts` (`PLANS` y `FAQ_ITEMS`).
  Si más adelante quieres mostrar precios, agrega un campo `price` a cada plan y muéstralo en
  `src/components/Plans.tsx`. Si cambias una pregunta o respuesta, actualiza también el JSON-LD
  `FAQPage` en `index.html`.
- El **portafolio** está en `PROJECTS` (`src/data.ts`) y las imágenes en `public/images/`.
  Ahora muestra ejemplos de soluciones; reemplázalos por casos reales cuando los tengas.

### Panel de administración

- Entra a `https://web.novasystec.pro/#admin` (en local: `http://localhost:5173/#admin`).
- La contraseña por defecto es `admin123` (cámbiala en la pestaña **Seguridad**).
- Desde ahí puedes subir imágenes, fijar precios, crear categorías y editar textos, logo y redes.
- **Recuperar contraseña:** en la pantalla de acceso pulsa **“¿Olvidaste tu contraseña?”**.
  Puedes restablecerla en ese mismo navegador (se guarda solo en el dispositivo) o pedir ayuda
  por WhatsApp. La contraseña nunca se envía a la nube.

> **Importante por seguridad**: cambia la contraseña por defecto. Las reglas actuales permiten
> escritura pública para el funcionamiento del sitio estático; si quieres mayor protección,
> restríngelas con Firebase Authentication.

## 🧱 Estructura

```
public/
  images/logo-novasystec.webp  # Logo principal de la marca
  images/project*.webp         # Imágenes optimizadas del portafolio
  favicon.png                  # Favicon
  apple-touch-icon.png         # Icono iOS
  og-image.jpg                 # Imagen para redes sociales (1200×630)
  robots.txt / sitemap.xml     # SEO
railway.json                   # Configuración de build/start para Railway
server.mjs                     # Servidor Node que sirve dist en Railway
src/
  components/                  # secciones de la página, panel admin y componentes de marca
  lib/
    config.tsx                 # estado global + sincronización + migración de marca
    cloud.ts                   # Firestore (config, estadísticas, imágenes)
    resolveImages.ts           # resolución y caché local de imágenes
    firebaseConfig.ts
    productImages.ts
  data.ts                      # perfil, servicios, planes (PLANS), FAQ (FAQ_ITEMS), productos y categorías
.agents/skills/                # Skills de diseño para agentes (Emil + Taste Skill)
```

## 📄 Licencia

Proyecto privado de NovaSystec.
