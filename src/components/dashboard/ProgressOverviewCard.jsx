import { BarChart3, CheckCircle2, Clock, FileQuestion } from 'lucide-react'

/**
 * Displays real local study task and completed quiz progress with honest empty states.
 */
function ProgressOverviewCard({ profile, tasks, quizHistory = [] }) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const taskCompletionPercent =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const subjectCount = Array.isArray(profile?.subjects_of_interest)
    ? profile.subjects_of_interest.length
    : 0

  const quizzesAttempted = quizHistory.length
  const latestQuiz =
    quizzesAttempted > 0 ? quizHistory[quizHistory.length - 1] : null

  return (
    <section
      aria-labelledby="progress-overview-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="progress-overview-heading"
              className="text-base font-bold text-slate-900"
            >
              Learning Progress Overview
            </h3>
            <p className="text-xs text-slate-500">
              Live status from your study plan, quizzes, and profile
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {/* Study Tasks Completed */}
        <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">
              Study Tasks
            </span>
            <CheckCircle2
              className="h-4 w-4 text-teal-600"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {totalTasks > 0 ? `${completedTasks} / ${totalTasks}` : '0'}
          </p>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all duration-300"
              style={{ width: `${taskCompletionPercent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            {totalTasks > 0
              ? `${taskCompletionPercent}% of planned tasks completed`
              : 'Add tasks in Smart Study Planner to track progress'}
          </p>
        </div>

        {/* Daily Study Target */}
        <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">
              Daily Study Plan
            </span>
            <Clock className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-xl font-extrabold text-slate-900">
            {profile?.daily_study_time || 'Not set'}
          </p>
          <p className="mt-2 text-[11px] text-slate-500">
            Across {subjectCount}{' '}
            {subjectCount === 1 ? 'selected subject' : 'selected subjects'}
          </p>
        </div>

        {/* Quizzes Attempted */}
        <div
          className={`rounded-2xl border p-4 ${
            quizzesAttempted > 0
              ? 'border-slate-200/70 bg-slate-50/70'
              : 'border-dashed border-slate-300 bg-slate-50/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">
              Quizzes Attempted
            </span>
            <FileQuestion
              className={`h-4 w-4 ${
                quizzesAttempted > 0 ? 'text-indigo-600' : 'text-slate-400'
              }`}
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {quizzesAttempted}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            {latestQuiz
              ? `Latest: ${latestQuiz.correctAnswers}/${latestQuiz.totalQuestions} (${latestQuiz.percentage}%) in ${latestQuiz.subject}`
              : 'No quiz attempts yet. Generate a quiz to test your understanding.'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProgressOverviewCard
