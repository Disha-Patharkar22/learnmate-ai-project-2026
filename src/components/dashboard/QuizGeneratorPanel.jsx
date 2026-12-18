import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  FileQuestion,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { generateQuiz } from '../../services/quizService'
import { calculateQuizScore } from '../../utils/quizScoring'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const QUESTION_COUNTS = [5, 10]
const OPTION_LETTERS = ['A', 'B', 'C', 'D']

/**
 * Interactive AI Quiz Generator powered by /api/gemini (Gemini 3.5 Flash-Lite).
 */
function QuizGeneratorPanel({ profile, onQuizCompleted }) {
  const subjects = Array.isArray(profile?.subjects_of_interest)
    ? profile.subjects_of_interest
    : []
  const subjectOptions = subjects.includes('General Study')
    ? subjects
    : [...subjects, 'General Study']

  const [subject, setSubject] = useState(subjectOptions[0] || 'General Study')
  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState('Medium')
  const [questionCount, setQuestionCount] = useState(5)

  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [activeQuiz, setActiveQuiz] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [scoreSummary, setScoreSummary] = useState(null)

  const activeSubject = subject || subjectOptions[0] || 'General Study'

  const handleGenerate = async (e) => {
    e.preventDefault()
    setFormError('')

    if (!topic.trim()) {
      setFormError('Please enter a topic for your quiz.')
      return
    }

    setLoading(true)
    try {
      const quiz = await generateQuiz({
        subject: activeSubject,
        topic: topic.trim(),
        difficulty,
        questionCount,
        educationLevel: profile?.education_level || '',
        classOrYear: profile?.class_or_year || '',
      })

      setActiveQuiz(quiz)
      setCurrentIndex(0)
      setSelectedAnswers({})
      setScoreSummary(null)
    } catch (err) {
      setFormError(
        err.message || 'Unable to generate your quiz right now. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSelectOption = (option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: option,
    }))
  }

  const handleFinishQuiz = () => {
    if (!activeQuiz?.questions) return
    const summary = calculateQuizScore(activeQuiz.questions, selectedAnswers)
    setScoreSummary(summary)
    onQuizCompleted?.({
      subject: activeQuiz.subject,
      topic: activeQuiz.topic,
      difficulty: activeQuiz.difficulty,
      ...summary,
    })
  }

  const handleRestartQuiz = () => {
    setCurrentIndex(0)
    setSelectedAnswers({})
    setScoreSummary(null)
  }

  const handleCreateNewQuiz = () => {
    setActiveQuiz(null)
    setCurrentIndex(0)
    setSelectedAnswers({})
    setScoreSummary(null)
    setFormError('')
  }

  const questions = activeQuiz?.questions || []
  const currentQuestion = questions[currentIndex]
  const answeredCount = Object.keys(selectedAnswers).length
  const progressPercent =
    questions.length > 0
      ? Math.round(((currentIndex + 1) / questions.length) * 100)
      : 0

  return (
    <section
      aria-labelledby="quiz-generator-heading"
      className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
            <FileQuestion className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="quiz-generator-heading"
              className="text-base font-bold text-slate-900"
            >
              AI Quiz Generator
            </h3>
            <p className="text-xs text-slate-500">
              Practice with AI-generated multiple-choice quizzes
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>Gemini AI</span>
        </span>
      </div>

      {/* State 1: Quiz Configuration Form */}
      {!activeQuiz && (
        <form onSubmit={handleGenerate} noValidate className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="quiz-subject-select"
              className="block text-xs font-semibold text-slate-600"
            >
              Subject
            </label>
            <select
              id="quiz-subject-select"
              value={activeSubject}
              disabled={loading}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm font-medium text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
            >
              {subjectOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quiz-topic-input"
              className="block text-xs font-semibold text-slate-600"
            >
              Topic
            </label>
            <input
              id="quiz-topic-input"
              type="text"
              disabled={loading}
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value)
                if (formError) setFormError('')
              }}
              placeholder={`e.g., Core concepts in ${activeSubject}`}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold text-slate-600">
                Difficulty
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {DIFFICULTIES.map((level) => {
                  const selected = difficulty === level
                  return (
                    <button
                      key={level}
                      type="button"
                      disabled={loading}
                      onClick={() => setDifficulty(level)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600'
                          : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:bg-white'
                      }`}
                    >
                      {level}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600">
                Questions
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {QUESTION_COUNTS.map((count) => {
                  const selected = questionCount === count
                  return (
                    <button
                      key={count}
                      type="button"
                      disabled={loading}
                      onClick={() => setQuestionCount(count)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
                        selected
                          ? 'border-teal-600 bg-teal-50 text-teal-800 ring-1 ring-teal-600'
                          : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:bg-white'
                      }`}
                    >
                      {count} Questions
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{formError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>
              {loading
                ? `Generating ${questionCount} Questions...`
                : 'Generate Quiz'}
            </span>
          </button>
        </form>
      )}

      {/* State 2: Active One-Question-At-A-Time Quiz */}
      {activeQuiz && !scoreSummary && currentQuestion && (
        <div className="mt-4 flex flex-1 flex-col">
          {/* Quiz Meta & Progress */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700">
              {activeQuiz.subject} &bull; {activeQuiz.topic}
            </span>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                {activeQuiz.difficulty}
              </span>
              <button
                type="button"
                onClick={handleCreateNewQuiz}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-800"
              >
                New Quiz
              </button>
            </div>
          </div>

          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span>
                Answered: {answeredCount} / {questions.length}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question & 4 Options */}
          <div className="mt-5 flex-1">
            <p className="text-sm font-bold leading-relaxed text-slate-900">
              {currentIndex + 1}. {currentQuestion.question}
            </p>

            <div className="mt-4 space-y-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentIndex] === option
                return (
                  <button
                    key={`${currentIndex}-${option}`}
                    type="button"
                    onClick={() => handleSelectOption(option)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-xs font-medium transition-all sm:text-sm ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 text-indigo-900 ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-indigo-300 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white text-slate-600 ring-1 ring-slate-200'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="flex-1">{option}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) =>
                    Math.min(questions.length - 1, prev + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-teal-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Finish Quiz</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* State 3: Quiz Results & Answer Review */}
      {activeQuiz && scoreSummary && (
        <div className="mt-4 flex flex-1 flex-col">
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-teal-50/70 p-5 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-sm">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <h4 className="mt-3 text-base font-extrabold text-slate-900">
              Quiz Completed!
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              {activeQuiz.subject} &bull; {activeQuiz.topic} (
              {activeQuiz.difficulty})
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-2.5">
                <p className="text-[11px] font-medium text-slate-500">Total</p>
                <p className="mt-0.5 text-base font-extrabold text-slate-900">
                  {scoreSummary.totalQuestions}
                </p>
              </div>
              <div className="rounded-xl border border-teal-200/80 bg-white p-2.5">
                <p className="text-[11px] font-medium text-teal-700">Correct</p>
                <p className="mt-0.5 text-base font-extrabold text-teal-700">
                  {scoreSummary.correctAnswers}
                </p>
              </div>
              <div className="rounded-xl border border-red-200/80 bg-white p-2.5">
                <p className="text-[11px] font-medium text-red-600">
                  Incorrect
                </p>
                <p className="mt-0.5 text-base font-extrabold text-red-600">
                  {scoreSummary.incorrectAnswers}
                </p>
              </div>
              <div className="rounded-xl border border-indigo-200/80 bg-white p-2.5">
                <p className="text-[11px] font-medium text-indigo-700">Score</p>
                <p className="mt-0.5 text-base font-extrabold text-indigo-700">
                  {scoreSummary.correctAnswers}/{scoreSummary.totalQuestions} (
                  {scoreSummary.percentage}%)
                </p>
              </div>
            </div>
          </div>

          {/* Per-Question Explanations */}
          <div className="mt-4 max-h-72 space-y-2.5 overflow-y-auto pr-1">
            {scoreSummary.breakdown.map((item) => (
              <div
                key={item.index}
                className={`rounded-xl border p-3.5 text-xs ${
                  item.isCorrect
                    ? 'border-teal-200 bg-teal-50/40'
                    : 'border-red-200 bg-red-50/40'
                }`}
              >
                <div className="flex items-start gap-2">
                  {item.isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-900">
                      {item.index + 1}. {item.question}
                    </p>
                    <p className="mt-1 text-slate-600">
                      Your answer:{' '}
                      <span className="font-semibold text-slate-800">
                        {item.selectedAnswer || 'Not answered'}
                      </span>
                    </p>
                    {!item.isCorrect && (
                      <p className="mt-0.5 text-teal-800">
                        Correct answer:{' '}
                        <span className="font-semibold">
                          {item.correctAnswer}
                        </span>
                      </p>
                    )}
                    <p className="mt-1.5 leading-relaxed text-slate-600">
                      {item.explanation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Restart / New Quiz */}
          <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restart Quiz</span>
            </button>
            <button
              type="button"
              onClick={handleCreateNewQuiz}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <span>Create New Quiz</span>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default QuizGeneratorPanel
