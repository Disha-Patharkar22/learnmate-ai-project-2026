import { Link } from 'react-router-dom'
import { ArrowLeft, GraduationCap } from 'lucide-react'

/**
 * Shared responsive shell for LearnMate AI authentication pages.
 */
function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      {/* Subtle decorative gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-200/25 blur-3xl"
      />

      {/* Top Navigation */}
      <div className="relative z-10 mx-auto flex w-full max-w-md items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            LearnMate <span className="text-indigo-600">AI</span>
          </span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Home</span>
        </Link>
      </div>

      {/* Auth Card */}
      <main className="relative z-10 mx-auto my-8 w-full max-w-md">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.75rem]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {subtitle}
              </p>
            )}
          </div>

          <div className="mt-6">{children}</div>

          {footer && (
            <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
              {footer}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Note */}
      <footer className="relative z-10 text-center text-xs text-slate-500">
        LearnMate AI &bull; Your Personal AI Learning Assistant
      </footer>
    </div>
  )
}

export default AuthLayout
