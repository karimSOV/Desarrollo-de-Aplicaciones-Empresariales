import axios from 'axios'

// Client of the quiz API (lab 8). The base address lives only here:
// no component writes the API address by hand.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { Authorization: `Token ${import.meta.env.VITE_API_TOKEN}` },
  timeout: 8000,
})

// GET /exams/ — the API answers 5 per page, so it follows "next" to the end.
export async function listExams() {
  const exams = []
  let url = '/exams/'
  while (url) {
    const response = await api.get(url)
    exams.push(...response.data.results)
    url = response.data.next
  }
  return exams
}

// POST /exams/ with the body { title }
export async function createExam(exam) {
  const response = await api.post('/exams/', exam)
  return response.data
}

// DELETE /exams/{id}/
export async function deleteExam(id) {
  await api.delete(`/exams/${id}/`)
}

// Turns an Axios error into a message for the screen.
export function describeError(error) {
  if (error.response) {
    const detail = error.response.data?.detail ?? 'revisa los datos enviados'
    return `La API respondió con el código ${error.response.status}: ${detail}`
  }
  // No response: the server is off, or the browser blocked the answer (CORS).
  return 'No se pudo conectar con la API. Revisa que Django esté encendido en 127.0.0.1:8000 y que permita el origen de esta página (CORS).'
}
