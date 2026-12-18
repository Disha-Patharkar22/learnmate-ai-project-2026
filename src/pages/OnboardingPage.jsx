import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  GraduationCap,
  Loader2,
  LogOut,
  MousePointerClick,
  PenTool,
  Plus,
  Sparkles,
  Target,
  User,
  X,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useStudentProfile } from '../hooks/useStudentProfile'
import { createStudentProfile } from '../services/profileService'
import {
  DAILY_STUDY_TIMES,
  EDUCATION_LEVELS,
  LEARNING_GOAL_PRESETS,
  LEARNING_STYLES,
  SUGGESTED_SUBJECTS,
  validateOnboardingForm,
} from '../utils/onboardingValidation'

const STYLE_ICONS = {
  Visual: Eye,
  Reading: FileText,
  Practice: PenTool,
  Interactive: MousePointerClick,
}

const CLASS_PLACEHOLDERS = {
  'School Student': 'e.g., Class 10 or Grade 12 (Science)',
  'College Student': 'e.g., 2nd Year B.Tech CSE',
  'Competitive Exam Aspirant': 'e.g., JEE 2027 / UPSC / NEET',
  Other: 'e.g., Self-paced / Bootcamp Learner',
}

function OnboardingPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const {
    profileLoading,
    profileError,
    hasCompletedOnboarding,
    saveProfileLocally,
    refreshProfile,
  } = useStudentProfile()

  const [fullName, setFullName] = useState(
    () => user?.user_metadata?.full_name || ''
  )
  const [educationLevel, setEducationLevel] = useState('')
  const [classOrYear, setClassOrYear] = useState('')
  const [institutionName, setInstitutionName] = useState('')
  const [subjectsOfInterest, setSubjectsOfInterest] = useState([])
  const [customSubject, setCustomSubject] = useState('')
  const [primaryLearningGoal, setPrimaryLearningGoal] = useState('')
  const [dailyStudyTime, setDailyStudyTime] = useState('')
  const [preferredLearningStyle, setPreferredLearningStyle] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  if (profileLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <Loader2
          className="h-8 w-8 animate-spin text-indigo-600"
          aria-hidden="true"
        />
        <p className="mt-3 text-sm font-medium text-slate-600">
          Checking your onboarding status...
        </p>
      </div>
    )
  }

  if (hasCompletedOnboarding && !successMessage) {
    return <Navigate to="/dashboard" replace />
  }

  const toggleSubject = (subject) => {
    setSubjectsOfInterest((prev) =>
      prev.includes(subject)
        ? prev.filter((item) => item !== subject)
        : [...prev, subject]
    )
  }

  const handleAddCustomSubject = () => {
    const trimmed = customSubject.trim()
    if (!trimmed) return

    const alreadyAdded = subjectsOfInterest.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase()
    )
    if (!alreadyAdded) {
      setSubjectsOfInterest((prev) => [...prev, trimmed])
    }
    setCustomSubject('')
  }

  const handleCustomSubjectKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddCustomSubject()
    }
  }

  const handleLogout = async () => {
    setSigningOut(true)
    await logout()
    setSigningOut(false)
    navigate('/login', { replace: true })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setSuccessMessage('')

    const formData = {
      fullName,
      educationLevel,
      classOrYear,
      institutionName,
      subjectsOfInterest,
      primaryLearningGoal,
      dailyStudyTime,
      preferredLearningStyle,
    }

    const validationError = validateOnboardingForm(formData)
    if (validationError) {
      setFormError(validationError)
      return
    }

    setSubmitting(true)
    const { data, error } = await createStudentProfile(user?.id, formData)
    setSubmitting(false)

    if (error) {
      if (error.code === '23505') {
        await refreshProfile()
        navigate('/dashboard', { replace: true })
        return
      }
      setFormError(
        error.message || 'Unable to save your onboarding details. Please try again.'
      )
      return
    }

    saveProfileLocally(data)
    setSuccessMessage('Profile saved! Taking you to your dashboard...')
    setTimeout(() => {
      navigate('/dashboard', { replace: true })
    }, 600)
  }

  const customAddedSubjects = subjectsOfInterest.filter(
    (subject) => !SUGGESTED_SUBJECTS.includes(subject)
  )

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 pb-16">
      {/* Subtle decorative gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-200/25 blur-3xl"
      />

      {/* Top Header */}
      <header className="relative z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                LearnMate <span className="text-indigo-600">AI</span>
              </span>
              <p className="hidden text-xs text-slate-500 sm:block">
                Signed in as {user?.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 sm:text-sm"
          >
            {signingOut ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <LogOut className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Log Out</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto mt-8 max-w-3xl px-4 sm:px-6">
        {/* Intro Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span>Personalize Your Learning Experience</span>
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tell us about your learning goals
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Complete this quick one-time setup so LearnMate AI can tailor
            explanations, quizzes, and study guidance to your needs.
          </p>
        </div>

        {/* Form Card */}
        <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
          {profileError && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>
                Could not verify an existing profile ({profileError}). You can
                still fill out your onboarding details below once the database
                table is ready.
              </span>
            </div>
          )}

          {formError && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{formError}</span>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="mb-6 flex items-start gap-2.5 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                aria-hidden="true"
              />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* Section 1: Learner Details */}
            <section aria-labelledby="section-learner-details">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-700">
                  1
                </span>
                <h2
                  id="section-learner-details"
                  className="text-base font-bold text-slate-900"
                >
                  Academic Background
                </h2>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {/* 1. Full Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="onboarding-full-name"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="onboarding-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                {/* 2. Education Level */}
                <div className="sm:col-span-2">
                  <span className="block text-sm font-semibold text-slate-700">
                    Education Level <span className="text-red-500">*</span>
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {EDUCATION_LEVELS.map((level) => {
                      const selected = educationLevel === level
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setEducationLevel(level)}
                          aria-pressed={selected}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                            selected
                              ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 shadow-2xs ring-1 ring-indigo-600'
                              : 'border-slate-200 bg-slate-50/40 text-slate-700 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <span>{level}</span>
                          {selected && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-indigo-600"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 3. Class / College Year */}
                <div>
                  <label
                    htmlFor="onboarding-class-year"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Class / College Year <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <BookOpen
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="onboarding-class-year"
                      type="text"
                      required
                      value={classOrYear}
                      onChange={(e) => setClassOrYear(e.target.value)}
                      placeholder={
                        CLASS_PLACEHOLDERS[educationLevel] ||
                        'e.g., Class 10, 2nd Year B.Tech'
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                {/* 4. Institution Name (Optional) */}
                <div>
                  <label
                    htmlFor="onboarding-institution"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Institution Name{' '}
                    <span className="text-xs font-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <div className="relative mt-1.5">
                    <Building2
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="onboarding-institution"
                      type="text"
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      placeholder="School, college, or institute"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Learning Preferences */}
            <section aria-labelledby="section-study-preferences">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-xs font-bold text-teal-700">
                  2
                </span>
                <h2
                  id="section-study-preferences"
                  className="text-base font-bold text-slate-900"
                >
                  Study Preferences &amp; Goals
                </h2>
              </div>

              <div className="mt-5 space-y-6">
                {/* 5. Subjects of Interest */}
                <div>
                  <span className="block text-sm font-semibold text-slate-700">
                    Subjects of Interest <span className="text-red-500">*</span>
                  </span>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Select one or more subjects, or add your own below.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {SUGGESTED_SUBJECTS.map((subject) => {
                      const active = subjectsOfInterest.includes(subject)
                      return (
                        <button
                          key={subject}
                          type="button"
                          onClick={() => toggleSubject(subject)}
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                            active
                              ? 'border-indigo-600 bg-indigo-600 text-white shadow-2xs'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50'
                          }`}
                        >
                          {subject}
                        </button>
                      )
                    })}

                    {customAddedSubjects.map((subject) => (
                      <span
                        key={subject}
                        className="inline-flex items-center gap-1.5 rounded-full border border-teal-600 bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                      >
                        <span>{subject}</span>
                        <button
                          type="button"
                          onClick={() => toggleSubject(subject)}
                          aria-label={`Remove ${subject}`}
                          className="rounded-full p-0.5 hover:bg-teal-700"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      onKeyDown={handleCustomSubjectKeyDown}
                      placeholder="Add another subject (e.g., Organic Chemistry)"
                      aria-label="Add custom subject"
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSubject}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:text-teal-700"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>

                {/* 6. Primary Learning Goal */}
                <div>
                  <label
                    htmlFor="onboarding-learning-goal"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Primary Learning Goal <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {LEARNING_GOAL_PRESETS.map((goal) => {
                      const active = primaryLearningGoal === goal
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setPrimaryLearningGoal(goal)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-teal-600 bg-teal-50 text-teal-800'
                              : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          {goal}
                        </button>
                      )
                    })}
                  </div>
                  <div className="relative mt-2.5">
                    <Target
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="onboarding-learning-goal"
                      type="text"
                      required
                      value={primaryLearningGoal}
                      onChange={(e) => setPrimaryLearningGoal(e.target.value)}
                      placeholder="Describe your main goal (e.g., Score 90%+ in finals)"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                {/* 7. Daily Available Study Time */}
                <div>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                    <Clock
                      className="h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>
                      Daily Available Study Time{' '}
                      <span className="text-red-500">*</span>
                    </span>
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {DAILY_STUDY_TIMES.map((timeOption) => {
                      const selected = dailyStudyTime === timeOption
                      return (
                        <button
                          key={timeOption}
                          type="button"
                          onClick={() => setDailyStudyTime(timeOption)}
                          aria-pressed={selected}
                          className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all sm:text-sm ${
                            selected
                              ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 ring-1 ring-indigo-600'
                              : 'border-slate-200 bg-slate-50/40 text-slate-700 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          {timeOption}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 8. Preferred Learning Style */}
                <div>
                  <span className="block text-sm font-semibold text-slate-700">
                    Preferred Learning Style{' '}
                    <span className="text-red-500">*</span>
                  </span>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {LEARNING_STYLES.map((style) => {
                      const Icon = STYLE_ICONS[style.value]
                      const selected = preferredLearningStyle === style.value
                      return (
                        <button
                          key={style.value}
                          type="button"
                          onClick={() => setPreferredLearningStyle(style.value)}
                          aria-pressed={selected}
                          className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? 'border-teal-600 bg-teal-50/60 ring-1 ring-teal-600'
                              : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              selected
                                ? 'bg-teal-600 text-white'
                                : 'bg-white text-slate-600 ring-1 ring-slate-200/70'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p
                              className={`text-sm font-bold ${
                                selected ? 'text-teal-900' : 'text-slate-900'
                              }`}
                            >
                              {style.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                              {style.description}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Submit */}
            <div className="border-t border-slate-100 pt-6">
              <button
                type="submit"
                disabled={submitting || Boolean(successMessage)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {submitting
                    ? 'Saving Profile...'
                    : 'Complete Onboarding & Continue'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default OnboardingPage
