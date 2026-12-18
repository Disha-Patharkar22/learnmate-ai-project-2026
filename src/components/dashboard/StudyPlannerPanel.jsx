import { useState } from 'react'
import {
  AlertCircle,
  CalendarCheck2,
  Check,
  Clock,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react'

/**
 * Persistent Smart Study Planner connected to Supabase study_tasks.
 */
function StudyPlannerPanel({
  profile,
  tasks,
  loading = false,
  error = '',
  actionError = '',
  adding = false,
  busyTaskIds = {},
  onRetry,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) {
  const subjects = Array.isArray(profile?.subjects_of_interest)
    ? profile.subjects_of_interest
    : []

  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState(subjects[0] || '')
  const [formError, setFormError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')

    if (!title.trim()) {
      setFormError('Please enter a study task.')
      return
    }

    const ok = await onAddTask({
      title: title.trim(),
      subject: subject || subjects[0] || '',
    })

    if (ok) {
      setTitle('')
    }
  }

  const displayError = formError || actionError

  return (
    <section
      aria-labelledby="study-planner-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="study-planner-heading"
              className="text-base font-bold text-slate-900"
            >
              Smart Study Planner
            </h3>
            <p className="text-xs text-slate-500">
              Organize daily tasks around your{' '}
              {profile?.daily_study_time || 'study'} schedule
            </p>
          </div>
        </div>

        {profile?.daily_study_time && (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            <Clock className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            <span>{profile.daily_study_time}</span>
          </span>
        )}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-2.5 sm:flex-row"
      >
        <input
          type="text"
          value={title}
          disabled={adding || loading}
          onChange={(e) => {
            setTitle(e.target.value)
            if (formError) setFormError('')
          }}
          placeholder="Add a study task (e.g., Revise Chapter 3 notes)"
          aria-label="Study task title"
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
        />

        {subjects.length > 0 && (
          <select
            value={subject || subjects[0]}
            disabled={adding || loading}
            onChange={(e) => setSubject(e.target.value)}
            aria-label="Task subject"
            className="rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
          >
            {subjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        )}

        <button
          type="submit"
          disabled={adding || loading}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {adding ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{adding ? 'Adding...' : 'Add Task'}</span>
        </button>
      </form>

      {displayError && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{displayError}</span>
        </div>
      )}

      {/* Loading / Load Error / Task List / Empty State */}
      {loading ? (
        <div
          role="status"
          className="mt-5 flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-7 text-xs font-medium text-slate-600"
        >
          <Loader2
            className="h-4 w-4 animate-spin text-indigo-600"
            aria-hidden="true"
          />
          <span>Loading your study tasks...</span>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/60 p-6 text-center"
        >
          <AlertCircle className="h-6 w-6 text-red-600" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-red-800">
            Could not load study tasks
          </p>
          <p className="mt-1 max-w-md text-xs text-red-700">{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-colors hover:bg-red-50"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      ) : tasks.length > 0 ? (
        <ul className="mt-5 space-y-2.5">
          {tasks.map((task) => {
            const taskTitle = task.task_title || task.title
            const isBusy = Boolean(busyTaskIds[task.id])
            return (
              <li
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3 transition-colors hover:bg-white"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => onToggleTask(task.id, !task.completed)}
                    aria-label={
                      task.completed
                        ? `Mark "${taskTitle}" incomplete`
                        : `Mark "${taskTitle}" complete`
                    }
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors disabled:opacity-50 ${
                      task.completed
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-300 bg-white hover:border-indigo-500'
                    }`}
                  >
                    {task.completed && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-sm font-medium ${
                        task.completed
                          ? 'text-slate-400 line-through'
                          : 'text-slate-800'
                      }`}
                    >
                      {taskTitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {task.subject && (
                    <span className="hidden rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 sm:inline-block">
                      {task.subject}
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => onDeleteTask(task.id)}
                    aria-label={`Delete "${taskTitle}"`}
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    {isBusy ? (
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-7 text-center">
          <CalendarCheck2
            className="h-6 w-6 text-slate-400"
            aria-hidden="true"
          />
          <p className="mt-2 text-sm font-semibold text-slate-700">
            No study tasks added yet
          </p>
          <p className="mt-1 max-w-sm text-xs text-slate-500">
            Add your first task above to plan today&apos;s session and save it
            to your account.
          </p>
        </div>
      )}
    </section>
  )
}

export default StudyPlannerPanel
