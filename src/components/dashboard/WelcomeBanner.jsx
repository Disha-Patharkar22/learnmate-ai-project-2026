import { ArrowRight, Clock, Sparkles, Target } from 'lucide-react'

function getTimeGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

/**
 * Personalized welcome banner displaying the student's name, goal, and quick actions.
 */
function WelcomeBanner({ profile, onNavigateSection }) {
  const fullName = profile?.full_name || 'Learner'
  const firstName = fullName.split(' ')[0]
  const goal = profile?.primary_learning_goal
  const studyTime = profile?.daily_study_time

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-700 p-6 text-white shadow-lg sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-teal-300/20 blur-2xl"
      />

      <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-50 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-teal-200" aria-hidden="true" />
            <span>Personal Study Dashboard</span>
          </span>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {getTimeGreeting()}, {firstName}!
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-indigo-100 sm:text-sm">
            {goal && (
              <span className="inline-flex items-center gap-1.5">
                <Target className="h-4 w-4 text-teal-200" aria-hidden="true" />
                <span>Goal: {goal}</span>
              </span>
            )}
            {studyTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal-200" aria-hidden="true" />
                <span>Daily Target: {studyTime}</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigateSection('tutor')}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 shadow-md transition-all hover:-translate-y-0.5 hover:bg-slate-50 sm:text-sm"
          >
            <span>Open AI Tutor</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('quiz')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 sm:text-sm"
          >
            <span>Configure Quiz</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default WelcomeBanner
