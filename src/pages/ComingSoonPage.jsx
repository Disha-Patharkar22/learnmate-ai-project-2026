import { Link } from 'react-router-dom'
import { ArrowLeft, Clock, GraduationCap } from 'lucide-react'

function ComingSoonPage({ mode = 'signup' }) {
  const isLogin = mode === 'login'
  const title = isLogin ? 'Login Coming Soon' : 'Sign Up Coming Soon'
  const description = isLogin
    ? 'Learner sign-in is scheduled for a future development milestone. Return to the landing page to explore LearnMate AI features.'
    : 'Account creation is scheduled for a future development milestone. Return to the landing page to explore what LearnMate AI offers.'

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-lg shadow-slate-200/60">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-sm">
          <GraduationCap className="h-6 w-6" aria-hidden="true" />
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Next Phase</span>
        </span>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  )
}

export default ComingSoonPage
