# Plan de Despliegue Continuo (CI/CD) 100% Gratuito — Coste 0€

Esta guía explica paso a paso cómo publicar y mantener actualizado el portfolio de **Carlota Sánchez de Ágreda** a **coste 0€/mes** usando **GitHub + Vercel** (opción recomendada) o **Cloudflare Pages** (alternativa).

Cada vez que subas cambios o nuevas obras a GitHub (`git push`), la web se recompilará y publicará automáticamente sin coste ni mantenimiento de servidores.

---

## Opción 1 (Recomendada): GitHub + Vercel (0€/mes)

El plan **Hobby** de Vercel es gratuito para portfolios personales, incluye certificado HTTPS/SSL automático, red CDN global y despliegues automáticos desde GitHub.

### 1. Crear cuenta en Vercel y conectar GitHub
1. Entra en [https://vercel.com/signup](https://vercel.com/signup).
2. Elige **Continue with GitHub** e inicia sesión con la cuenta de GitHub donde está alojado el repositorio `carlota-portfolio`.

### 2. Importar el proyecto
1. En el panel de Vercel, haz clic en **Add New... → Project**.
2. Busca el repositorio **`carlota-portfolio`** y pulsa **Import**.
3. Verifica la configuración de compilación (Vercel la detecta automáticamente para Vite):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Pulsa **Deploy**. En menos de 1 minuto tendrás una URL pública gratuita del tipo `https://carlota-portfolio.vercel.app`.

### 3. Cómo funciona el CI/CD automático
A partir de ese momento:
- Cada `git push` a la rama `main` dispara automáticamente un nuevo despliegue en producción.
- Cada rama secundaria o Pull Request genera una **URL de previsualización** temporal antes de publicar en producción.

---

## Opción 2 (Alternativa): Cloudflare Pages (0€/mes)

Cloudflare Pages también ofrece ancho de banda ilimitado y HTTPS gratuito en su plan Free:

1. Entra en [https://dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Selecciona el repositorio **`carlota-portfolio`**.
3. Configura:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Pulsa **Save and Deploy**.

---

## Vincular un dominio personalizado en el futuro (ej. `carlotasanchez.com`)

Si en el futuro Carlota compra un dominio propio (en Cloudflare Registrar, Porkbun, Namecheap, Nominalia, etc.):

### En Vercel:
1. Ve a tu proyecto en Vercel → **Settings → Domains**.
2. Escribe el dominio (por ejemplo `carlotasanchez.com`) y pulsa **Add**.
3. Vercel te mostrará los registros DNS exactos que debes copiar en el panel de tu proveedor de dominio:
   - **Dominio raíz (`carlotasanchez.com`):** registro `A` apuntando a `76.76.21.21` (o el valor que indique Vercel en pantalla).
   - **Subdominio `www` (`www.carlotasanchez.com`):** registro `CNAME` apuntando a `cname.vercel-dns.com`.
4. Espera entre 5 y 30 minutos a que se propaguen los DNS. Vercel emitirá e instalará automáticamente el **certificado SSL (HTTPS)** gratuito.

### En Cloudflare Pages:
1. Ve a **Workers & Pages → tu proyecto → Custom domains → Set up a custom domain**.
2. Si gestionas los DNS en Cloudflare, la configuración del registro `CNAME` y del certificado SSL se realiza con un solo clic.
