# Semana 12 — Frontend (React + Vite)

Cartelera CineLab del laboratorio 11 con dos páginas nuevas que consumen la
API de Django de [`../backend`](../backend) con Axios:

- `/examenes`: listado con los estados de carga, datos y error, y botón para eliminar.
- `/examenes/nuevo`: formulario de alta.

```powershell
npm install
copy .env.example .env.local     # pegar el token de profe en VITE_API_TOKEN
npm run dev
```

Las instrucciones completas para levantar los dos lados están en el
[README de semana-12](../README.md).

## Archivos nuevos

```text
src/
├── api/client.js                 dirección base y funciones listExams, createExam, deleteExam
└── pages/
    ├── ExamListPage/             GET al montar, tabla, eliminar y los tres estados
    └── ExamFormPage/             entrada controlada, POST y errores de validación
```

`main.jsx` envuelve la aplicación en `BrowserRouter` y `App.jsx` declara las
rutas `/`, `/examenes` y `/examenes/nuevo` con `react-router-dom`.

## Dependencias

- `react`, `react-dom`, `react-hot-toast`, `axios` y `react-router-dom`.
- Desarrollo: `vite`, `@vitejs/plugin-react` y `oxlint`.
