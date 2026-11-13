import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../../components/Button/Button.jsx'
import { createExam, describeError } from '../../api/client.js'
import './ExamFormPage.css'

// Form to create an exam: controlled input, POST and back to the list.
function ExamFormPage() {
  const [title, setTitle] = useState('')
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault() // the browser does not send the form; React does
    setSaving(true)
    setErrors({})
    try {
      const exam = await createExam({ title })
      toast.success(`Se creó el examen «${exam.title}»`)
      navigate('/examenes')
    } catch (err) {
      if (err.response?.status === 400) {
        // Validation error: the API says which field is wrong and why.
        setErrors(err.response.data)
      } else {
        toast.error(describeError(err))
      }
      setSaving(false)
    }
  }

  return (
    <section className="page">
      <p className="eyebrow">POST /api/exams/</p>
      <h1 className="page-title">Nuevo examen</h1>
      <p className="text-muted page-subtitle">El examen se guarda en la API de Django del laboratorio 8.</p>

      <form className="exam-form" onSubmit={handleSubmit} noValidate>
        <label className="field-label" htmlFor="exam-title">
          Título
        </label>
        <input
          id="exam-title"
          className="field-input"
          type="text"
          placeholder="Por ejemplo: Django · Formularios"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && (
          <ul className="field-errors" role="alert">
            {errors.title.map((message) => (
              <li key={message}>⚠ {message}</li>
            ))}
          </ul>
        )}

        <div className="exam-form-actions">
          <Button type="submit">{saving ? 'Guardando…' : 'Guardar examen'}</Button>
          <Link className="button button-soft" to="/examenes">
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  )
}

export default ExamFormPage
