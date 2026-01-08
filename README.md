# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Notes: Using Tailwind CSS

If you want to use the Tailwind-based header provided in `src/components/Header.jsx`, make sure Tailwind CSS is installed and configured for this Vite project. Minimal steps:

1. Install Tailwind and its peer deps:

	npm install -D tailwindcss postcss autoprefixer

2. Initialize Tailwind:

	npx tailwindcss init -p

3. Configure `tailwind.config.js` to include your `src` files, for example:

```js
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
```

4. Add Tailwind directives to your main CSS (e.g., `src/index.css` or `src/main.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

After that, restart the dev server and the Tailwind classes in `Header.jsx` will apply.
