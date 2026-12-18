import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { useStudentProfile } from '../hooks/useStudentProfile'

/**
 * Ensures authenticated users complete onboarding before accessing the dashboard.
 */
function RequireOnboarding({ children }) {
  const {
    profileLoading,
    profileError,
    hasCompletedOnboarding,
    refreshProfile,
  } = useStudentProfile()

  if (profileLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <Loader2
          className="h-8 w-8 animate-spin text-indigo-600"
          aria-hidden="true"
        />
        <p className="mt-3 text-sm font-medium text-slate-600">
          Loading your learning profile...
        </p>
      </div>
    )
  }

  if (profileError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-lg">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-lg font-bold text-slate-900">
            Could not load profile
          </h1>
          <p className="mt-2 text-sm text-slate-600">{profileError}</p>
          <button
            type="button"
            onClick={refreshProfile}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    )
  }

  if (!hasCompletedOnboarding) {
    return <Navigate to="/onboarding" replace />
  }

  return children
}

export default RequireOnboarding
