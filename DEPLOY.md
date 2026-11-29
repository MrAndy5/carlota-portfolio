# Plan de Despliegue Continuo (CI/CD) 100% Gratuito — Coste 0€

El portfolio de **Carlota Sánchez de Ágreda** ya cuenta con un flujo de **despliegue continuo automático (CI/CD)** configurado a coste **0€/mes** mediante **GitHub Pages + GitHub Actions**.

- **URL pública activa:** [https://mrandy5.github.io/carlota-portfolio/](https://mrandy5.github.io/carlota-portfolio/)
- **Workflow CI/CD:** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

Cada vez que subas nuevas obras o cambios a la rama `main` (`git push`), GitHub Actions compila automáticamente el proyecto (`npm run build`) y actualiza la web pública en ~1 minuto sin coste alguno.

---

## Vincular un dominio personalizado en GitHub Pages (ej. `carlotasanchez.com`)

Si en el futuro Carlota compra un dominio propio (en Cloudflare Registrar, Porkbun, Namecheap, Nominalia, etc.):

1. Entra en el repositorio en GitHub → **Settings → Pages → Custom domain**.
2. Escribe el dominio (por ejemplo `www.carlotasanchez.com` o `carlotasanchez.com`) y pulsa **Save**.
3. Configura en tu proveedor DNS:
   - **Para subdominio `www`:** registro `CNAME` apuntando a `mrandy5.github.io`.
   - **Para dominio raíz (`carlotasanchez.com`):** registros `A` apuntando a las IPs oficiales de GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
4. Cuando se propaguen los DNS (5–30 min), marca **Enforce HTTPS** en **Settings → Pages** para activar el certificado SSL gratuito.

---

## Alternativas gratuitas opcionales (Vercel / Cloudflare Pages)

Si en algún momento prefieres usar **Vercel** o **Cloudflare Pages** (también 0€/mes):
- **Vercel:** [https://vercel.com/signup](https://vercel.com/signup) → **Continue with GitHub** → **Import** `carlota-portfolio` (Build: `npm run build`, Output: `dist`).
- **Cloudflare Pages:** [https://dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Connect to Git** → `carlota-portfolio` (Build: `npm run build`, Output: `dist`).
