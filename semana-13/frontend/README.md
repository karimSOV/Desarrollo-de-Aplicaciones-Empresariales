# Semana 13 — Frontend (React + Vite)

Cliente de la tienda CineLab. Toma la cartelera de la semana 12 y le agrega
las páginas de la tienda, que piden los datos a la API de Django de
[`../backend`](../backend):

- `/tienda`: catálogo con tarjetas (imagen, precio y categoría), filtro por
  categoría y los estados de carga, datos y error.
- `/tienda/nuevo`: formulario para crear un producto.
- `/tienda/:id/editar`: el mismo formulario con los datos del producto.

```powershell
npm install
copy .env.example .env.local     # pegar el token de karim en VITE_API_TOKEN
npm run dev
```

Las instrucciones para levantar los dos lados están en el
[README de semana-13](../README.md).

## Archivos de la tienda

```text
src/
├── services/
│   ├── apiClient.js          Axios con la dirección base y el token
│   ├── productService.js     list, get, create, update, remove
│   └── categoryService.js    list, get, create, update, remove
├── components/
│   ├── CategoryFilter/       botones «Todas» y uno por categoría
│   └── ProductCard/          tarjeta con imagen, precio, categoría, editar y eliminar
└── pages/
    ├── CatalogPage/          carga por servicio, filtro, eliminar y los tres estados
    └── ProductFormPage/      formulario controlado para crear y editar
```

Ningún componente importa Axios: todos usan los servicios.

## Dependencias

- `react`, `react-dom`, `react-hot-toast`, `axios` y `react-router-dom`.
- Desarrollo: `vite`, `@vitejs/plugin-react` y `oxlint`.
