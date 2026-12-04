import axios from 'axios'

// The only Axios instance of the app: the base address and the token live here.
// Components never import axios; they use productService and categoryService.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { Authorization: `Token ${import.meta.env.VITE_API_TOKEN}` },
  timeout: 8000,
})

// Turns an Axios error into a message for the screen.
export function describeError(error) {
  if (error.response) {
    const detail = error.response.data?.detail ?? 'revisa los datos enviados'
    return `La API respondió con el código ${error.response.status}: ${detail}`
  }
  // No response: the server is off, or the browser blocked the answer (CORS).
  return 'No se pudo conectar con la API. Revisa que Django esté encendido en 127.0.0.1:8000.'
}

export default apiClient
