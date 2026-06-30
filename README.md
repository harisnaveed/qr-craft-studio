# QR Craft Studio

A free, browser-based QR code generator built with React. Create custom QR codes with live preview, color themes, center logos, and high-resolution exports — no backend, no API keys, and no paid services required.

**GitHub:** [github.com/harisnaveed/qr-craft-studio](https://github.com/harisnaveed/qr-craft-studio)  
**Live stack:** 100% client-side · MIT-licensed dependencies only

---

## Features

| Feature | Description |
|--------|-------------|
| **Generate QR** | Encode any text, URL, email, phone number, or custom data |
| **Live preview** | Updates instantly as you type |
| **Fixed output size** | Downloads at **1000×1000px** (square, print-ready) |
| **Custom colors** | Foreground & background pickers plus 6 preset swatches |
| **Center logo** | Upload PNG, JPG, or SVG with adjustable size (10–35%) |
| **Download** | Export as **PNG** or **JPG** |
| **Dark / light mode** | Theme toggle with `localStorage` persistence |
| **Animations** | Subtle motion via Framer Motion and Tailwind |
| **Responsive** | Works on desktop and mobile |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [React 19](https://react.dev/) |
| Build tool | [Vite 8](https://vite.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| QR generation | [qrcode.react](https://www.npmjs.com/package/qrcode.react) |
| Animations | [Framer Motion](https://www.framer.com/motion/) |
| Linting | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) |

All dependencies are **free and open source**. Nothing runs on a server — your data never leaves the browser.

---

## Project Structure

```
qr-craft-studio/
├── public/
│   └── favicon.svg          # App favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Page title and subtitle
│   │   ├── ThemeToggle.jsx  # Dark / light mode switch
│   │   ├── QrInput.jsx      # Text / URL input field
│   │   ├── ColorControls.jsx# Color pickers and presets
│   │   ├── LogoUpload.jsx   # Logo upload and size slider
│   │   ├── QrPreview.jsx    # Live QR preview (260px window)
│   │   └── DownloadButton.jsx# PNG and JPG download buttons
│   ├── hooks/
│   │   ├── useTheme.js      # Theme state and localStorage
│   │   └── useQrDownload.js # Canvas to PNG / JPG export
│   ├── constants.js         # QR size, presets, defaults
│   ├── App.jsx              # Main layout and shared state
│   ├── main.jsx             # React entry point
│   └── index.css            # Tailwind imports and global styles
├── index.html               # HTML shell and theme flash guard
├── vite.config.js           # Vite + React + Tailwind plugins
├── package.json
└── README.md
```

---

## Prerequisites

Before you begin, make sure you have the following installed:

- **[Node.js](https://nodejs.org/)** — version **18** or higher (LTS recommended)
- **[npm](https://www.npmjs.com/)** — comes with Node.js
- **[Git](https://git-scm.com/)** — for cloning the repository

Check your versions:

```bash
node -v
npm -v
git --version
```

---

## Clone & Setup

```bash
git clone https://github.com/harisnaveed/qr-craft-studio.git
cd qr-craft-studio
npm install
```

---

## Run on Your Local Machine

### Start the development server

```bash
npm run dev
```

Open the URL shown in the terminal (usually **http://localhost:5173/**).

### Build for production

```bash
npm run build
```

Output is written to the `dist/` folder.

### Preview the production build

```bash
npm run preview
```

### Lint the code

```bash
npm run lint
```

---

## How to Use

1. Enter text or a URL in the **Text or URL** field.
2. Pick **foreground** and **background** colors, or click a preset swatch.
3. Optionally upload a **center logo** and adjust its size.
4. Preview the QR code in the square preview window on the right.
5. Click **Download PNG** or **Download JPG** to save a **1000×1000px** file.
6. Toggle **dark / light mode** from the button in the header.

> **Tip:** When using a center logo, the app automatically uses high error correction (`level H`) so the QR code remains scannable.

---

## Configuration

Key values live in `src/constants.js`:

| Constant | Default | Purpose |
|----------|---------|---------|
| `QR_SIZE` | `1000` | Export resolution (width & height in px) |
| `PREVIEW_SIZE` | `260` | On-screen preview window size |
| `DEFAULT_VALUE` | `https://example.com` | Initial QR content |
| `COLOR_PRESETS` | 6 themes | One-click color combinations |

---

## Browser Support

Works in all modern browsers that support:

- HTML5 Canvas
- ES modules
- CSS custom properties

Tested on Chrome, Firefox, Edge, and Safari.

---

## License

This project is open source. All third-party libraries used are free and open source under their respective licenses (MIT, etc.).

---

## Acknowledgments

- [qrcode.react](https://github.com/zpao/qrcode.react) — QR code rendering
- [Vite](https://vite.dev/) — Fast development and builds
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
