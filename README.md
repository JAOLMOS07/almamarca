# El alma de nuestra marca 💛

Workbook interactivo y privado para descubrir, con calma, el alma de una marca de moda. Una sola persona, sin login. Todo se guarda solo en el navegador (`localStorage`) y se puede exportar a **JSON** y **PDF**.

## Características

- **100% del lado del cliente**: sin backend, sin base de datos, sin autenticación.
- **Autoguardado** en cada cambio, con indicador "Guardado ✓". Cierra y vuelve sin perder nada.
- **Mobile-first** y responsive: pensado para usarse desde el celular.
- **Flujo por pasos**: Bienvenida → 8 secciones → Resumen y exportación. Nada es obligatorio.
- **Exportar JSON** (`alma-de-marca.json`) con el esquema fijo de abajo.
- **Exportar PDF** vía hoja de estilo de impresión + `window.print()` ("Guardar como PDF").
- Funciona sin internet una vez cargada.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de producción:

```bash
npm run build && npm start
```

## Desplegar en Vercel

1. Sube esta carpeta a un repositorio (GitHub/GitLab).
2. En [vercel.com](https://vercel.com) → *New Project* → importa el repo.
3. Framework: **Next.js** (autodetectado). Sin variables de entorno. *Deploy*.

O desde la terminal:

```bash
npm i -g vercel
vercel
```

## Estructura

```
app/
  layout.tsx        Layout raíz, fuentes, metadatos
  page.tsx          Renderiza <Workbook/>
  globals.css       Tailwind + estilos de impresión (PDF)
components/
  Workbook.tsx      Flujo por pasos, progreso, autoguardado, navegación
  sections.tsx      Las 8 secciones
  Summary.tsx       Resumen + exportar JSON / PDF / reiniciar
  ui.tsx            Campos, chips, tarjetas reutilizables
lib/
  types.ts          Tipos + estado inicial + listas de opciones
  useWorkbook.ts    Hook de estado con persistencia en localStorage
```

## Esquema del JSON exportado

```json
{
  "version": 1,
  "completedAt": "ISO-8601 timestamp",
  "corazon": { "sentimiento": "", "problemaQueCambiamos": "", "mensajeAlOido": "" },
  "persona": { "nombre": "", "edad": "", "ocupacion": "", "fraseFrenteAlEspejo": "", "momentoFeliz": "", "cuentasQueSigue": "" },
  "personalidad": { "palabras": [], "palabrasTop3": [], "trato": "tu | usted", "usaEmojis": true, "fraseEjemplo": "" },
  "visual": { "paleta": [{ "hex": "#RRGGBB", "nota": "" }], "sensaciones": [], "pinterestUrl": "", "imagenesInspiracion": ["url o dato"] },
  "logo": { "tipos": [], "formas": [], "simbolos": "", "referencias": [{ "url": "", "nota": "" }] },
  "nombres": [{ "nombre": "", "favorito": false, "nota": "" }],
  "promesa": { "ayudamosA": "", "a": "", "sin": "", "fraseLibre": "" },
  "libre": { "marcasQueAma": "", "loQueNoQuiere": "", "extra": "" }
}
```

## Notas

- Las imágenes subidas se guardan como data-URL en `localStorage`. Mejor pocas y livianas para no llenar el almacenamiento (límite ~5 MB).
- Para el PDF, el método principal es "Guardar como PDF" desde el diálogo de impresión del navegador (el más confiable en móvil y escritorio).
- Stack: Next.js 14 (App Router) · TypeScript · Tailwind CSS.
