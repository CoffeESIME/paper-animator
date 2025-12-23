# ✂️ Paper Animator

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.17-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-Private-red?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)

> 🎨 Create stunning stop-motion style paper cutout animations from any image. Perfect for video content, social media, and creative projects.

---

## 📸 Preview

A real-time canvas-based animation tool that transforms static images into charming paper craft animations with customizable effects.

---

## ✨ Features

### 🖼️ Core Functionality
- **Paper Cutout Effect** — Transform any image into a realistic paper cutout with rough edges
- **Transparent PNG Support** — Automatic contour detection for transparent images
- **Background Layering** — Add custom backgrounds behind your animated cutout
- **Video Export** — Export animations as WebM video files

### 🎬 Animation Engine
- **Trajectory System** — Click to define custom motion paths (linear or curved)
- **Catmull-Rom Splines** — Smooth curved path interpolation
- **Wiggle Animation** — Organic micro-movements for stop-motion feel
- **Speed Curves** — Uniform, Ease In/Out, or Accelerate/Decelerate motion

### ⚙️ Customization Options
| Category | Parameters |
|----------|------------|
| **Size** | Scale control (10% - 200%) |
| **Paper Edge** | Thickness, Roughness, Detail, Cutout Style |
| **Texture** | Paper texture overlay strength |
| **Shadow** | Offset X/Y, Blur, Opacity |
| **Animation** | Wiggle Speed, Wiggle Amplitude |
| **Contour** | Detection Rays, Smoothing, Threshold, Padding |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/paper-animator.git
cd paper-animator

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3300`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📖 Usage Guide

### Basic Workflow

1. **Upload Image** — Click "Image" button to load your main subject
2. **Add Background** (optional) — Click "Background" to set a scene backdrop
3. **Define Path** — Click on canvas to add trajectory waypoints
4. **Customize** — Adjust paper edge, shadow, and animation settings
5. **Export** — Download as WebM video

### Controls

| Action | Input |
|--------|-------|
| Add waypoint | Left Click on canvas |
| Clear trajectory | Right Click on canvas |
| Toggle path visibility | "Show Trajectory Path" toggle |
| Switch path mode | Linear / Curved buttons |

---

## 📁 Project Structure

```
paper-animator/
├── public/
│   └── assets/
│       └── paper-texture.png    # Paper overlay texture
├── src/
│   ├── components/
│   │   ├── Editor.jsx           # Canvas rendering & animation engine
│   │   └── Sidebar.jsx          # Settings panel UI
│   ├── utils/
│   │   ├── mathUtils.js         # Bezier curves, noise, interpolation
│   │   └── paperUtils.js        # Paper effect generation
│   ├── App.jsx                  # Main application state
│   ├── App.css                  # Component styles
│   ├── index.css                # Global styles & design system
│   └── main.jsx                 # React entry point
├── index.html
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── eslint.config.js
└── package.json
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19.2 |
| **Build Tool** | Vite 7.2.4 |
| **Styling** | Tailwind CSS 4.1.17 |
| **Animation** | Framer Motion 12.23 |
| **Icons** | Lucide React 0.556 |
| **File Handling** | React Dropzone 14.3 |

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3300 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is private. All rights reserved.

---

## 🙏 Acknowledgments

- Paper texture overlays for realistic material simulation
- Perlin noise algorithms for organic motion
- Catmull-Rom spline interpolation for smooth curves

---

<p align="center">Made with ❤️ for creatives and content creators</p>
