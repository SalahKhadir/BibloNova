# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Backend alignment

### Env variables

- `VITE_API_BASE_URL` sets the API base URL used by the frontend.

Defaults:

- Local dev (default): `http://localhost:8081/api` from `.env`.
- Docker build: `http://localhost:8080/api` from `.env.docker`.

### Local dev

```bash
npm install
npm run dev
```

### Docker build/run

```bash
docker build --build-arg VITE_MODE=docker -t biblonova-frontend .
docker run --rm -p 5173:80 biblonova-frontend
```

### Ports matrix

| Mode | Frontend origin(s) | Backend URL | MySQL URL | Exposed host ports |
| --- | --- | --- | --- | --- |
| Local backend | http://localhost:5173, http://127.0.0.1:5173 | http://localhost:8081 | mysql://localhost:3307 | Frontend: 5173, Backend: 8081, MySQL: 3307 |
| Docker backend | http://localhost:5173, http://127.0.0.1:5173 | http://localhost:8080 | mysql://localhost:3307 | Frontend: 5173, Backend: 8080, MySQL: 3307 |
