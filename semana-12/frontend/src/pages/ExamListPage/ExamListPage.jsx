import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../../components/Button/Button.jsx'
import Skeleton from '../../components/Skeleton/Skeleton.jsx'
import { deleteExam, describeError, listExams } from '../../api/client.js'
import './ExamListPage.css'

// "2026-11-13T10:20:00-05:00" -> "13/11/2026"
function formatDate(date) {
  return new Date(date).toLocaleDateString('es-PE')
}

// List of exams from the API, with its three states: loading, data and error.
function ExamListPage() {
  const [exams, setExams] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  // Asks the API for the exams and saves the result or the error.
  function fetchExams() {
    listExams()
      .then((data) => {
        setExams(data)
        setStatus('success')
      })
      .catch((err) => {
        setError(describeError(err))
        setStatus('error')
      })
  }

  // The GET runs once, when the page is mounted.
  useEffect(() => {
    fetchExams()
  }, [])

  function handleRetry() {
    setStatus('loading')
    fetchExams()
  }

  // DELETE with the id and, when it finishes, refresh the list.
  async function handleDelete(exam) {
    if (!window.confirm(`¿Eliminar el examen «${exam.title}» y sus preguntas?`)) {
      return
    }
    try {
      await deleteExam(exam.id)
      toast.success(`Se eliminó «${exam.title}»`)
      fetchExams()
    } catch (err) {
      toast.error(describeError(err))
    }
  }

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">API del laboratorio 8</p>
          <h1 className="page-title">Exámenes</h1>
          <p className="text-muted page-subtitle">Datos de GET /api/exams/ en Django</p>
        </div>
        <Link className="button button-primary" to="/examenes/nuevo">
          + Nuevo examen
        </Link>
      </div>

      {status === 'loading' && (
        <div className="exam-table-wrap" role="status">
          <p className="visually-hidden">Cargando exámenes…</p>
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="exam-skeleton-row">
              <Skeleton width="40px" height="16px" />
              <Skeleton width="45%" height="16px" />
              <Skeleton width="60px" height="16px" />
              <Skeleton width="90px" height="16px" />
              <Skeleton width="90px" height="34px" />
            </div>
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="page-error" role="alert">
          <h2 className="page-error-title">⚠ No se pudieron cargar los exámenes</h2>
          <p className="text-muted">{error}</p>
          <Button onClick={handleRetry}>Reintentar</Button>
        </div>
      )}

      {status === 'success' && exams.length === 0 && (
        <p className="text-muted">Todavía no hay exámenes. Crea el primero con «+ Nuevo examen».</p>
      )}

      {status === 'success' && exams.length > 0 && (
        <div className="exam-table-wrap">
          <table className="exam-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Preguntas</th>
                <th>Creado</th>
                <th aria-label="Acciones"></th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => (
                <tr key={exam.id}>
                  <td className="exam-id">{exam.id}</td>
                  <td className="exam-title">{exam.title}</td>
                  <td>{exam.question_count}</td>
                  <td>{formatDate(exam.created_at)}</td>
                  <td className="exam-actions">
                    <Button variant="danger" onClick={() => handleDelete(exam)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-muted exam-count">{exams.length} exámenes</p>
        </div>
      )}
    </section>
  )
}

export default ExamListPage
