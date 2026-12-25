# Language of Love

**117 languages. One flower.**

Language of Love is an interactive 3D visual experience in which thousands of typographic instances of the phrase “I love you” come together to form a blooming rose. The project brings together multilingual text, procedural geometry, custom GPU shaders and a choreographed camera sequence.

The language dataset currently contains 117 language entries. The flower is rendered using 22,186 instanced typographic elements, with a surrounding animated star field.

## Features

- **A typographic rose:** 22,186 instances are arranged into a flower using generated geometry and custom GLSL shaders.
- **117 languages:** a bundled dataset of translations of “I love you”, including Latin, Cyrillic, Arabic and various Asian and African writing systems.
- **Choreographed animation:** the flower blooms through a timed sequence with animated camera movements.
- **Interactive camera:** enable free orbit controls to rotate, pan and zoom around the flower.
- **Timeline controls:** scrub through the animation or jump between its labelled phases.
- **Reduced-motion support:** when the operating system requests reduced motion, the experience opens on a still view of the completed rose.
- **Responsive rendering:** the camera framing adapts to narrow screens, and rendering quality can step down on slower devices.
- **WebGL recovery:** the scene handles graphics-context loss and attempts to restore rendering when the context returns.

## Tech stack

- [React](https://react.dev/) 19
- [Three.js](https://threejs.org/) 0.187
- [Vite](https://vite.dev/) 7
- Custom GLSL vertex and fragment shaders
- JavaScript (ES modules)

The project uses Google Fonts for Cormorant Garamond and JetBrains Mono. A modern browser with **WebGL 2** support is required to render the 3D scene.

## Getting started

### Requirements

- Node.js (use a current supported LTS release)
- npm
- A modern browser with WebGL 2 support

### Install dependencies

```bash
git clone https://github.com/hammer123mmax/language-of-love.git
cd language-of-love
npm install
```

### Run the development server

```bash
npm run dev
```

Vite prints the local URL in the terminal. The project's default development address is `http://127.0.0.1:5173/`.

### Create a production build

```bash
npm run build
```

The optimized static site is generated in the `dist/` directory.

### Preview the production build locally

```bash
npm run preview
```

## Project structure

```text
language-of-love/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── FlowerScene.jsx
    │   └── Hud.jsx
    ├── data/
    │   └── languageData.json
    ├── shaders/
    │   └── wordShaders.js
    └── utils/
        ├── petalCoordinates.js
        ├── textAtlas.js
        └── timeline.js
```

- `FlowerScene.jsx` creates and animates the Three.js scene.
- `Hud.jsx` contains the timeline, phase navigation and camera controls.
- `languageData.json` contains the language names and translations.
- `wordShaders.js` contains the custom shaders used to render the typographic instances and stars.
- `petalCoordinates.js`, `textAtlas.js` and `timeline.js` handle flower layout, text-atlas generation and animation timing.

## License

This project is released under the [MIT License](LICENSE). See the `LICENSE` file for the full license text.

## Author

Created and maintained by [@hammer123mmax](https://github.com/hammer123mmax).
