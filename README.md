# Hola 👋

## 📜 ¿Cuánto vivieron realmente los personajes bíblicos?

**Línea de tiempo interactiva + investigación profunda** sobre la longevidad y la cronología de los personajes bíblicos: desde Adán y Matusalén (Génesis 5) hasta Jesús y el apóstol Juan, situados en una línea de tiempo de más de 4.300 años.

### ✨ Qué incluye

- **Línea de tiempo interactiva** con **57 personajes** en barras de colores diferenciadas por era (antediluvianos, postdiluvianos, patriarcas, éxodo y conquista, jueces, reyes, profetas, Nuevo Testamento). Cada barra muestra el **nombre, la edad que vivió y la referencia bíblica**.
- **Línea vertical + barra horizontal deslizante**: arrastra por el tiempo y descubre **quiénes estaban vivos** en el año sobre el que está la línea, con el año marcado y una lista de contemporáneos con su edad en ese momento.
- Filtros por categoría, zoom, reproducción animada y salto a eventos clave (Creación, Diluvio, Éxodo, Templo de Salomón, caída de Jerusalén…).
- **Panel «📖 Investigación profunda»** integrado: tradiciones textuales comparadas (Masorético / Septuaginta / Samaritano), sistemas cronológicos (Ussher vs. Thiele vs. crítica académica), la curva del declive de la longevidad, casos singulares y fuentes.
- **Dossier de investigación** completo descargable: `investigacion.html` y `investigacion.docx` (Word).

### 🧪 Base cronológica

Texto Masorético (Génesis 5 y 11) con lectura larga de los 430 años de Éxodo 12:40, anclado en 1 Reyes 6:1: **Creación ≈ 4174 a.C.**, Diluvio ≈ 2518 a.C., Éxodo 1446 a.C., Templo 967/966 a.C. Cada personaje lleva su grado de certeza (exacta / bíblica / estimada).

### 🛠 Tecnologías

React 19 · TypeScript · Vite 7 · Tailwind CSS 4

### 🚀 Cómo ejecutarlo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # build de producción en un solo archivo (dist/index.html)
```

### 📁 Estructura

```
index.html              # entrada de Vite
src/App.tsx             # línea de tiempo interactiva
src/ResearchPanel.tsx   # panel «Investigación profunda»
src/data.ts             # 57 personajes, edades, fechas y referencias
investigacion.html      # dossier de investigación (autocontenido)
investigacion.docx      # dossier en Word
legacy/index-d3.html    # versión anterior del proyecto (D3.js)
```
