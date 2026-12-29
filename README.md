# VoleyRadar MX — Convocatorias de Voleibol Varonil (Jalisco y México)

App personal para encontrar convocatorias de **voleibol varonil** con prioridad en **Jalisco** y categoría **2008 y menores** (2009, 2010, 2011+), además de **Juvenil Menor/Mayor** y **Libre**.

Se actualiza **automáticamente en segundo plano cada 6 horas** gratis usando **GitHub Actions** y se abre desde tu celular con **GitHub Pages**.

---

## Cómo subirlo a tu GitHub (paso a paso en 3 minutos)

### Paso 1 — Crear el repositorio en GitHub
1. Entra a [github.com/new](https://github.com/new).
2. En **Repository name** escribe: `voley-convocatorias`
3. Déjalo en **Public** (necesario para que GitHub Pages sea 100% gratis).
4. Dale clic al botón verde **Create repository**.

### Paso 2 — Subir estos archivos
1. En la pantalla de tu repositorio nuevo, dale clic a **uploading an existing file**.
2. Descomprime el archivo `voley-convocatorias-github.zip` y arrastra **todos los archivos y carpetas** (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `package.json`, `data/`, `scripts/`, y `.github/`).
   - *Tip:* si tu navegador no muestra la carpeta oculta `.github`, crea el archivo manualmente en GitHub: **Add file → Create new file**, escribe exactamente `.github/workflows/update-torneos.yml` y pega su contenido.
3. Dale **Commit changes**.

### Paso 3 — Activar tu página web (GitHub Pages)
1. En tu repositorio, ve arriba a **Settings** → menú izquierdo **Pages**.
2. En **Build and deployment → Branch**, cambia `None` a **`main`** y deja `/ (root)`.
3. Dale **Save**. En 1–2 minutos arriba te saldrá tu enlace:
   `https://TU-USUARIO.github.io/voley-convocatorias/`

### Paso 4 — Activar el robot automático (cada 6 horas)
1. Ve arriba a la pestaña **Actions** de tu repositorio.
2. Si aparece un botón verde **I understand my workflows, go ahead and enable them**, dale clic.
3. A la izquierda pícale a **Actualizar Convocatorias de Voleibol** → botón **Run workflow** para correrlo la primera vez al instante.
4. A partir de ahí, GitHub correrá el robot **solo cada 6 horas** y guardará las nuevas convocatorias en `data/torneos.json`.

---

## Qué incluye cada archivo
- `index.html`, `styles.css`, `app.js` — Página web rápida para teléfono y PC (apartados por categoría, filtro Jalisco/México, favoritos y copiar para WhatsApp).
- `scripts/fetch-torneos.mjs` — Robot en Node.js (cero dependencias) que rastrea convocatorias en web, portales de voleibol de Jalisco/México, PDFs y publicaciones públicas indexadas de IG/FB/YouTube.
- `.github/workflows/update-torneos.yml` — Automatización gratuita cada 6 horas en segundo plano.
- `data/torneos.json` — Base de datos actualizada con las convocatorias encontradas.
