# Semana 12 — Ajax y Servicios Web: React consume la API de Django

El proyecto tiene dos partes que se levantan por separado:

| Carpeta | Qué es | Dirección | Origen que espera |
| --- | --- | --- | --- |
| [`backend`](backend) | API de cuestionarios del laboratorio 8 (Django REST Framework) con CORS | `http://127.0.0.1:8000/api/` | Solo acepta peticiones del navegador desde `http://localhost:5173` |
| [`frontend`](frontend) | Cartelera CineLab del laboratorio 11 (React + Vite) con Axios | `http://localhost:5173/` | Llama a la API en `http://127.0.0.1:8000/api` |

## 1. Levantar el backend

```powershell
cd semana-12/backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py seed_quiz
.\.venv\Scripts\python.exe manage.py drf_create_token profe
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

`seed_quiz` carga 2 exámenes de ejemplo y crea el usuario `profe` (staff). El
último comando de la preparación muestra su token, que usa React.

CORS (`config/settings.py`):

- `corsheaders` está en `INSTALLED_APPS`.
- `corsheaders.middleware.CorsMiddleware` va justo después de `SecurityMiddleware`.
- `CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]`: solo el origen de React,
  sin comodín. Cualquier otro origen es bloqueado por el navegador.

## 2. Levantar el frontend

```powershell
cd semana-12/frontend
npm install
copy .env.example .env.local     # y pegar el token de profe en VITE_API_TOKEN
npm run dev
```

Abrir <http://localhost:5173/examenes>. El archivo `.env.local` tiene el
token y no se sube a GitHub (está en `.gitignore`); `.env.example` muestra qué
variables hacen falta.

## Qué hace el frontend con la API

| Pantalla | Petición | Carga | Datos | Error |
| --- | --- | --- | --- | --- |
| `/examenes` | `GET /api/exams/` al montar la página (`useEffect`) | Filas esqueleto | Tabla con ID, título, preguntas, fecha y «Eliminar» | Mensaje con el motivo y «Reintentar» |
| `/examenes` (Eliminar) | `DELETE /api/exams/{id}/` y luego `GET` otra vez | — | La fila desaparece y aparece un aviso | Aviso con el motivo |
| `/examenes/nuevo` | `POST /api/exams/` con `{ "title": … }` | Botón «Guardando…» | Vuelve al listado con el examen nuevo | Mensaje de la API bajo el campo (400) o aviso |

Todas las direcciones están en `frontend/src/api/client.js`; ningún componente
escribe la dirección de la API a mano.

## Pruebas de errores

- **CORS:** quitar `http://localhost:5173` de `CORS_ALLOWED_ORIGINS` → la
  consola del navegador muestra *blocked by CORS policy* y la página, el estado
  de error. Volver a ponerlo lo arregla.
- **Validación:** enviar el formulario con el título vacío → la API responde
  400 y la página muestra «Este campo no puede estar en blanco.».
- **Servidor apagado:** detener `runserver` con la página abierta y pulsar
  «Reintentar» o recargar → estado de error, no una pantalla en blanco.
