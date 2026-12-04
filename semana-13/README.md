# Semana 13 — Estructura de una aplicación de comercio electrónico

Tienda de la dulcería CineLab: un catálogo de productos con categorías. Django
guarda los datos y los entrega como API; React los muestra y los modifica.
Son dos proyectos separados que se levantan cada uno con su propio comando.

| Carpeta | Lado | Qué hace | Dirección |
| --- | --- | --- | --- |
| [`backend`](backend) | Servidor | Django + Django REST Framework. App `catalog` con los modelos `Category` y `Product`, el administrador y la API | `http://127.0.0.1:8000/api/` |
| [`frontend`](frontend) | Cliente | React + Vite. Páginas de la tienda que piden los datos a la API por medio de servicios con Axios | `http://localhost:5173/tienda` |

El servidor no sabe cómo se dibuja la tienda: solo responde JSON. El cliente
no guarda datos: todo lo que muestra lo pide a la API. Por eso cada lado se
puede cambiar sin tocar el otro, mientras la API responda igual.

## Modelo de datos

```text
Category 1 ──── N Product
  id                id
  name (único)      category  → FK a Category
  description       name, description
                    price (decimal), stock (entero ≥ 0)
                    image (archivo en media/products/)
                    created_at
```

## 1. Levantar el backend (servidor)

```powershell
cd semana-13/backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py createsuperuser
.\.venv\Scripts\python.exe manage.py seed_catalog
.\.venv\Scripts\python.exe manage.py drf_create_token karim
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

- `createsuperuser` crea el usuario del administrador (en el laboratorio:
  `karim`, `karim@campus.test`). La contraseña no está en el repositorio.
- `seed_catalog` carga las 3 categorías y los 9 productos con imagen. Se puede
  correr más de una vez: no duplica nada. Los mismos datos también se pueden
  crear a mano en <http://127.0.0.1:8000/admin/>.
- `drf_create_token karim` muestra el token que usa React para modificar.
- Pillow es necesario para el campo `ImageField`. Las imágenes subidas se
  guardan en `backend/media/`, que no se sube a GitHub.
- CORS: `CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]`. Solo el origen de
  React puede llamar a la API desde el navegador.

## 2. Levantar el frontend (cliente)

```powershell
cd semana-13/frontend
npm install
copy .env.example .env.local     # pegar el token de karim en VITE_API_TOKEN
npm run dev
```

Abrir <http://localhost:5173/tienda>. `.env.local` tiene el token y no se sube
a GitHub.

## API

| Método | Ruta | Qué hace | Quién |
| --- | --- | --- | --- |
| GET | `/api/categories/` | Lista las categorías con su número de productos | Cualquiera |
| GET | `/api/categories/{id}/` | Una categoría | Cualquiera |
| POST / PATCH / DELETE | `/api/categories/…` | Crea, modifica o elimina una categoría | Staff con token |
| GET | `/api/products/` | Lista los productos con la categoría **anidada** | Cualquiera |
| GET | `/api/products/?category={id}` | Productos de una categoría | Cualquiera |
| GET | `/api/products/{id}/` | Un producto con su categoría anidada | Cualquiera |
| POST | `/api/products/` | Crea un producto (`category_id`, imagen opcional) | Staff con token |
| PATCH | `/api/products/{id}/` | Modifica un producto | Staff con token |
| DELETE | `/api/products/{id}/` | Elimina un producto | Staff con token |

Ejemplo de un producto: la categoría llega dentro del mismo objeto, así que la
tarjeta se dibuja con una sola petición.

```json
{
  "id": 9,
  "name": "Gorra azul",
  "price": "35.00",
  "stock": 20,
  "image": "http://127.0.0.1:8000/media/products/gorra.jpg",
  "category": { "id": 3, "name": "Merchandising", "description": "…" }
}
```

Para escribir se envía `category_id`; para leer llega `category` completa.

## Capa de servicios del frontend

```text
src/services/
├── apiClient.js        instancia de Axios: dirección base, token y tiempo de espera
├── productService.js   list, get, create, update, remove
└── categoryService.js  list, get, create, update, remove
```

Ningún componente importa Axios: las páginas llaman a `productService` y
`categoryService`. Si cambia la dirección de la API, solo se toca `.env.local`.

## Pruebas

```powershell
cd semana-13/backend
.\.venv\Scripts\python.exe manage.py test catalog
```

Comprueban la categoría anidada, el filtro por categoría, el conteo de
productos y que solo el staff pueda crear.

## Créditos de las imágenes

Fotos de Wikimedia Commons, guardadas en `backend/catalog/seed_images/`:

| Archivo | Autor | Licencia |
| --- | --- | --- |
| [Popcorn!! (2521342015).jpg](https://commons.wikimedia.org/wiki/File:Popcorn!!_(2521342015).jpg) | Joelle Nebbe-Mornod | CC BY 2.0 |
| [Caramel Popcorn (32402585090).jpg](https://commons.wikimedia.org/wiki/File:Caramel_Popcorn_(32402585090).jpg) | Steven Miller | CC BY 2.0 |
| [Caramel Chocolate Popcorn in a bucket (15256400336).jpg](https://commons.wikimedia.org/wiki/File:Caramel_Chocolate_Popcorn_in_a_bucket_(15256400336).jpg) | Personal Creations | CC BY 2.0 |
| [Nachos-cheese (cropped).jpg](https://commons.wikimedia.org/wiki/File:Nachos-cheese_(cropped).jpg) | chee.hong | CC BY 2.0 |
| [Lucozade Caribbean Crush 2.jpg](https://commons.wikimedia.org/wiki/File:Lucozade_Caribbean_Crush_2.jpg) | Mx. Granger | CC0 |
| [Innocent Bubbles 1.jpg](https://commons.wikimedia.org/wiki/File:Innocent_Bubbles_1.jpg) | Mx. Granger | CC0 |
| [Merchandising Coffee mug … 'DCD' logo.jpeg](https://commons.wikimedia.org/wiki/File:Merchandising_Coffee_mug_from_band_Dead_Can_Dance_with_'DCD'_logo.jpeg) | Pittigrilli | CC BY-SA 4.0 |
| [Merchandising Coffee mug … 'DCD' logo - black.jpg](https://commons.wikimedia.org/wiki/File:Merchandising_Coffee_mug_from_band_Dead_Can_Dance_with_'DCD'_logo_-_black.jpg) | Pittigrilli | CC BY-SA 4.0 |
| [Baseball cap.jpg](https://commons.wikimedia.org/wiki/File:Baseball_cap.jpg) | TexasRebel | Dominio público |
