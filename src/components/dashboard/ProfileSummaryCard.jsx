import {
  BookOpen,
  Building2,
  Clock,
  GraduationCap,
  Sparkles,
  Target,
  User,
} from 'lucide-react'

/**
 * Displays the authenticated learner's saved Supabase onboarding profile.
 */
function ProfileSummaryCard({ profile }) {
  if (!profile) return null

  const subjects = Array.isArray(profile.subjects_of_interest)
    ? profile.subjects_of_interest
    : []

  return (
    <section
      aria-labelledby="profile-summary-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <User className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="profile-summary-heading"
              className="text-base font-bold text-slate-900"
            >
              Student Profile Summary
            </h3>
            <p className="text-xs text-slate-500">
              Synced from your onboarding preferences
            </p>
          </div>
        </div>
        <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
          {profile.preferred_learning_style} Learner
        </span>
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-slate-50/80 p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <User className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
            <span>Full Name</span>
          </dt>
          <dd className="mt-1 text-sm font-bold text-slate-900">
            {profile.full_name}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50/80 p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <GraduationCap
              className="h-3.5 w-3.5 text-indigo-500"
              aria-hidden="true"
            />
            <span>Education &amp; Level</span>
          </dt>
          <dd className="mt-1 text-sm font-bold text-slate-900">
            {profile.education_level}
          </dd>
          <dd className="text-xs text-slate-600">{profile.class_or_year}</dd>
        </div>

        <div className="rounded-xl bg-slate-50/80 p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Building2
              className="h-3.5 w-3.5 text-teal-600"
              aria-hidden="true"
            />
            <span>Institution</span>
          </dt>
          <dd className="mt-1 text-sm font-bold text-slate-900">
            {profile.institution_name || 'Not specified'}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50/80 p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Target
              className="h-3.5 w-3.5 text-teal-600"
              aria-hidden="true"
            />
            <span>Primary Goal</span>
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900">
            {profile.primary_learning_goal}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50/80 p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Clock
              className="h-3.5 w-3.5 text-indigo-500"
              aria-hidden="true"
            />
            <span>Daily Study Time</span>
          </dt>
          <dd className="mt-1 text-sm font-bold text-slate-900">
            {profile.daily_study_time}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50/80 p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Sparkles
              className="h-3.5 w-3.5 text-teal-600"
              aria-hidden="true"
            />
            <span>Learning Style</span>
          </dt>
          <dd className="mt-1 text-sm font-bold text-slate-900">
            {profile.preferred_learning_style}
          </dd>
        </div>
      </dl>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <BookOpen className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
          <span>Subjects of Interest</span>
        </p>
        {subjects.length > 0 ? (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {subjects.map((subject) => (
              <span
                key={subject}
                className="rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700"
              >
                {subject}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-1.5 text-xs text-slate-500">
            No subjects selected yet.
          </p>
        )}
      </div>
    </section>
  )
}

export default ProfileSummaryCard
