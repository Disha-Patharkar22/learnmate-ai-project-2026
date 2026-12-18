import { useState } from 'react'
import {
  AlertCircle,
  Loader2,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react'
import { askConceptTutor } from '../../services/tutorService'
import TutorResponseContent from './TutorResponseContent'

/**
 * Interactive AI Concept Tutor connected to /api/gemini with learning-style adaptation.
 */
function ConceptTutorPanel({ profile }) {
  const subjects = Array.isArray(profile?.subjects_of_interest)
    ? profile.subjects_of_interest
    : []
  const learningStyle = profile?.preferred_learning_style || 'Interactive'

  const subjectOptions = subjects.includes('General Study')
    ? subjects
    : [...subjects, 'General Study']

  const [selectedSubject, setSelectedSubject] = useState(
    subjectOptions[0] || 'General Study'
  )
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [validationError, setValidationError] = useState('')
  const [apiError, setApiError] = useState('')
  const [exchanges, setExchanges] = useState([])
  const [lastInteractionId, setLastInteractionId] = useState(null)

  const activeSubject = selectedSubject || subjectOptions[0] || 'General Study'

  const starterPrompts = [
    `Explain a core concept in ${activeSubject} step by step`,
    `Give me a real-world example for ${activeSubject}`,
    `What common mistakes should I avoid in ${activeSubject}?`,
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setValidationError('')
    setApiError('')

    const trimmedQuestion = question.trim()
    if (!trimmedQuestion) {
      setValidationError('Please enter a concept or question to explore.')
      return
    }

    setLoading(true)
    try {
      const result = await askConceptTutor({
        subject: activeSubject,
        question: trimmedQuestion,
        learningStyle,
        educationLevel: profile?.education_level || '',
        classOrYear: profile?.class_or_year || '',
        previousInteractionId: lastInteractionId,
      })

      setExchanges((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${prev.length}`,
          subject: result.subject || activeSubject,
          learningStyle: result.learningStyle || learningStyle,
          question: trimmedQuestion,
          answer: result.answer,
        },
      ])
      setLastInteractionId(result.interactionId || null)
      setQuestion('')
    } catch (err) {
      setApiError(
        err.message ||
          'Unable to get an explanation right now. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      aria-labelledby="concept-tutor-heading"
      className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="concept-tutor-heading"
              className="text-base font-bold text-slate-900"
            >
              AI Concept Tutor
            </h3>
            <p className="text-xs text-slate-500">
              Tailored for {learningStyle} learning
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {exchanges.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setExchanges([])
                setLastInteractionId(null)
                setApiError('')
              }}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-60"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Gemini AI</span>
          </span>
        </div>
      </div>

      {/* Subject Selection */}
      <div className="mt-4">
        <label
          htmlFor="tutor-subject-select"
          className="block text-xs font-semibold text-slate-600"
        >
          Subject Focus
        </label>
        <select
          id="tutor-subject-select"
          value={activeSubject}
          disabled={loading}
          onChange={(e) => {
            setSelectedSubject(e.target.value)
            setLastInteractionId(null)
          }}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm font-medium text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
        >
          {subjectOptions.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      {/* Starter Prompts */}
      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-600">
          Starter Questions
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={loading}
              onClick={() => {
                setQuestion(prompt)
                setValidationError('')
                setApiError('')
              }}
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 disabled:opacity-60"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation / Loading / Empty State Area */}
      <div className="mt-4 max-h-96 flex-1 overflow-y-auto rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
        {exchanges.length > 0 || loading ? (
          <div className="space-y-4">
            {exchanges.map((item) => (
              <div key={item.id} className="space-y-2.5">
                <div className="ml-auto max-w-[85%] rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs leading-relaxed text-white shadow-2xs">
                  {item.question}
                </div>
                <div className="rounded-2xl border border-teal-200/80 bg-white p-4 shadow-2xs">
                  <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                    <span className="text-[11px] font-bold text-teal-700">
                      LearnMate AI &bull; {item.subject}
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                      {item.learningStyle} Style
                    </span>
                  </div>
                  <TutorResponseContent content={item.answer} />
                </div>
              </div>
            ))}

            {loading && (
              <div
                role="status"
                className="flex items-center gap-2.5 rounded-2xl border border-indigo-100 bg-white p-4 text-xs font-medium text-indigo-700 shadow-2xs"
              >
                <Loader2
                  className="h-4 w-4 shrink-0 animate-spin"
                  aria-hidden="true"
                />
                <span>
                  Generating a {learningStyle.toLowerCase()} explanation for{' '}
                  {activeSubject}...
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="flex h-full min-h-28 flex-col items-center justify-center text-center">
            <p className="text-xs font-semibold text-slate-700">
              Ask anything about {activeSubject}
            </p>
            <p className="mt-1 max-w-xs text-[11px] leading-relaxed text-slate-500">
              Pick a starter question above or enter your own topic below to get
              a clear, {learningStyle.toLowerCase()}-friendly explanation.
            </p>
          </div>
        )}
      </div>

      {validationError && (
        <p role="alert" className="mt-2.5 text-xs font-medium text-red-600">
          {validationError}
        </p>
      )}

      {apiError && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{apiError}</span>
        </div>
      )}

      {/* Question Form */}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          type="text"
          value={question}
          disabled={loading}
          onChange={(e) => {
            setQuestion(e.target.value)
            if (validationError) setValidationError('')
          }}
          placeholder={`Ask a question about ${activeSubject}...`}
          aria-label="Ask AI Concept Tutor"
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {loading ? 'Thinking' : 'Ask'}
          </span>
        </button>
      </form>
    </section>
  )
}

export default ConceptTutorPanel
