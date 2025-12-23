# 🛠️ SKILLS.md — Tecnologías y Patrones Detectados

> Análisis técnico exhaustivo del repositorio **Paper Animator**

---

## 📦 Frontend

### Framework Principal
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **React** | `^19.2.0` | Biblioteca UI con Hooks (useState, useRef, useEffect, useImperativeHandle, forwardRef) |
| **React DOM** | `^19.2.0` | Renderizado para navegador |

### Build Tools
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Vite** | `^7.2.4` | Bundler y dev server de nueva generación |
| **@vitejs/plugin-react** | `^5.1.1` | Plugin oficial de React para Vite |

### Estilos
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Tailwind CSS** | `^4.1.17` | Framework CSS utility-first (v4 con nueva sintaxis) |
| **@tailwindcss/postcss** | `^4.1.18` | Plugin PostCSS para Tailwind v4 |
| **PostCSS** | `^8.5.6` | Transformador de CSS |
| **Autoprefixer** | `^10.4.22` | Auto-prefijos para compatibilidad cross-browser |

### Librerías de UI/UX
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Framer Motion** | `^12.23.25` | Librería de animaciones declarativas |
| **Lucide React** | `^0.556.0` | Iconos SVG como componentes React |
| **clsx** | `^2.1.1` | Utilidad para clases condicionales |
| **tailwind-merge** | `^3.4.0` | Merge inteligente de clases Tailwind |
| **react-dropzone** | `^14.3.8` | Componente drag-and-drop para archivos |

---

## ⚙️ DevOps / Herramientas de Desarrollo

### Linting y Calidad de Código
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **ESLint** | `^9.39.1` | Linter para JavaScript/JSX |
| **@eslint/js** | `^9.39.1` | Configuración base de ESLint |
| **eslint-plugin-react-hooks** | `^7.0.1` | Reglas para React Hooks |
| **eslint-plugin-react-refresh** | `^0.4.24` | Soporte para React Fast Refresh |
| **globals** | `^16.5.0` | Variables globales para ESLint |

### Tipos (para IDE Support)
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **@types/react** | `^19.2.5` | Tipos TypeScript para React |
| **@types/react-dom** | `^19.2.3` | Tipos TypeScript para React DOM |

### Configuración del Proyecto
| Archivo | Propósito |
|---------|-----------|
| `vite.config.js` | Configuración de Vite (puerto 3300) |
| `postcss.config.js` | Pipeline de PostCSS con Tailwind + Autoprefixer |
| `tailwind.config.js` | Configuración personalizada de Tailwind |
| `eslint.config.js` | Reglas de linting |
| `.gitignore` | Exclusiones de Git |

---

## 🎨 Patrones de Diseño Detectados

### Arquitectura de Componentes
| Patrón | Ubicación | Descripción |
|--------|-----------|-------------|
| **Container/Presentational** | `App.jsx` / `Editor.jsx`, `Sidebar.jsx` | Separación entre lógica de estado y presentación |
| **Controlled Components** | `Sidebar.jsx` | Todos los sliders/toggles controlados por React state |
| **Lifting State Up** | `App.jsx` | Estado centralizado pasado como props a hijos |
| **forwardRef + useImperativeHandle** | `Editor.jsx` | Exposición selectiva de métodos del hijo al padre |

### Gestión de Estado
| Patrón | Ubicación | Descripción |
|--------|-----------|-------------|
| **useState** | `App.jsx`, `Editor.jsx` | Estado local para UI y datos |
| **useRef** | `Editor.jsx` | Referencias a canvas y animation frames |
| **Derived State** | `Editor.jsx` | Cálculo de `hasTransparency` desde `image` |

### Renderizado y Animación
| Patrón | Ubicación | Descripción |
|--------|-----------|-------------|
| **requestAnimationFrame Loop** | `Editor.jsx:animate()` | Loop de animación optimizado |
| **Canvas 2D API** | `Editor.jsx:drawFrame()` | Renderizado directo en canvas |
| **Offscreen Canvas** | `Editor.jsx:extractConvexHullContour()` | Procesamiento de imagen fuera de pantalla |
| **Composite Operations** | `Editor.jsx:drawPaperCutout()` | Blend modes ('multiply', 'overlay') |

### Algoritmos Matemáticos
| Algoritmo | Ubicación | Descripción |
|-----------|-----------|-------------|
| **Perlin-like Noise** | `mathUtils.js:noise()` | Ruido pseudoaleatorio para movimiento orgánico |
| **Linear Interpolation (lerp)** | `mathUtils.js:lerp()` | Interpolación lineal |
| **Cubic Bézier Curves** | `mathUtils.js:cubicBezier()` | Curvas de Bézier cúbicas |
| **Catmull-Rom Splines** | `Editor.jsx:getPointOnSpline()` | Splines para trayectorias suaves |
| **Ray Casting** | `Editor.jsx:extractConvexHullContour()` | Detección de contorno por rayos |
| **Smoothstep** | `Editor.jsx:animate()` | Curvas de easing (gaussian) |

### Procesamiento de Imagen
| Técnica | Ubicación | Descripción |
|---------|-----------|-------------|
| **Alpha Channel Analysis** | `Editor.jsx` | Detección de transparencia |
| **Contour Extraction** | `Editor.jsx:extractConvexHullContour()` | Extracción de silueta |
| **Contour Smoothing** | `Editor.jsx:smoothContour()` | Suavizado iterativo de puntos |
| **Quadratic Bézier Paths** | `Editor.jsx:drawContourPath()` | Curvas suaves para bordes |

### Exportación de Medios
| Técnica | Ubicación | Descripción |
|---------|-----------|-------------|
| **MediaRecorder API** | `Editor.jsx:exportVideo()` | Grabación de canvas a video |
| **captureStream()** | `Editor.jsx` | Stream de canvas para grabación |
| **Blob/URL.createObjectURL** | `Editor.jsx` | Generación de archivo descargable |
| **WebM VP9 Codec** | `Editor.jsx` | Formato de video de salida |

---

## 📐 Patrones de CSS

| Patrón | Ubicación | Descripción |
|--------|-----------|-------------|
| **CSS Custom Properties** | `index.css` | Variables CSS para theming |
| **Flexbox Layout** | `index.css`, `App.jsx` | Layout flexible responsivo |
| **CSS Grid** | `index.css` | Grids para botones y controles |
| **Custom Scrollbar** | `index.css` | Estilización de scrollbar WebKit |
| **Box Shadow / Drop Shadow** | `index.css` | Sombras para profundidad visual |
| **CSS Transitions** | `index.css` | Transiciones suaves en hover |
| **Glassmorphism Elements** | `Editor.jsx` | Overlays semi-transparentes |

---

## 🔧 APIs del Navegador Utilizadas

| API | Uso |
|-----|-----|
| **Canvas 2D Context** | Renderizado de animación |
| **ImageData** | Análisis de píxeles para detección de transparencia |
| **MediaRecorder** | Grabación de video |
| **URL.createObjectURL** | Creación de URLs para descarga |
| **requestAnimationFrame** | Loop de animación optimizado |
| **performance.now()** | Timing preciso para animación |
| **FileReader / Image** | Carga de imágenes del usuario |

---

## 📊 Resumen de Dependencias

```
Dependencias de Producción: 7
Dependencias de Desarrollo:  11
Total:                       18
```

### Por Categoría
- **UI/React**: 4 dependencias
- **Styling**: 5 dependencias  
- **Build**: 2 dependencias
- **Linting**: 5 dependencias
- **Types**: 2 dependencias

---

<p align="center">📅 Generado: Diciembre 2024</p>
