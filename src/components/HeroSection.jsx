import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  CalendarCheck2,
  CheckCircle2,
  Compass,
  HelpCircle,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

const QUICK_HIGHLIGHTS = [
  'Clear AI concept breakdowns',
  'Interactive practice quizzes',
  'Structured daily study plans',
]

const STUDY_PLAN_ITEMS = [
  { task: 'Understand Newton’s Second Law', done: true },
  { task: 'Complete 5-question concept quiz', done: true },
  { task: 'Review summary flashcards', done: false },
]

function HeroSection() {
  const handleExploreClick = (e) => {
    e.preventDefault()
    const target = document.querySelector('#features')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Subtle decorative gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 -z-0 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
              <span>Your Personal AI Learning Assistant</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Learn Smarter.{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-teal-600 bg-clip-text text-transparent">
                Grow Faster.
              </span>{' '}
              Achieve More.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              LearnMate AI helps students break down complex concepts with an
              intelligent tutor, test their mastery through adaptive quizzes, and
              organize every study session in one calm, focused workspace.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25"
              >
                <span>Start Learning Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#features"
                onClick={handleExploreClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700 hover:shadow-sm"
              >
                <Compass className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>Explore Features</span>
              </a>
            </div>

            {/* Value Highlights */}
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-600">
              {QUICK_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Dashboard Preview Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Mockup Window */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-200/70 sm:p-6">
                {/* Mockup Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                      <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Study Workspace
                      </p>
                      <p className="text-xs text-slate-500">
                        Physics &bull; Motion &amp; Forces
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                    AI Ready
                  </span>
                </div>

                {/* Mockup Cards Grid */}
                <div className="mt-5 space-y-4">
                  {/* AI Concept Tutor Preview */}
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>AI Concept Tutor</span>
                      </div>
                      <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-indigo-600 shadow-2xs">
                        Step-by-step
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-800">
                      &ldquo;Why does acceleration double when net force doubles?&rdquo;
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      From <span className="font-semibold text-slate-800">F = m &times; a</span>,
                      with constant mass, acceleration grows directly in proportion
                      to the applied net force.
                    </p>
                  </div>

                  {/* Two-column Mini Widgets */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Quiz Practice Card */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                          <HelpCircle
                            className="h-3.5 w-3.5 text-teal-600"
                            aria-hidden="true"
                          />
                          Quiz Check
                        </span>
                        <span className="text-xs font-bold text-teal-700">4 / 5</span>
                      </div>
                      <p className="mt-2 text-xs text-slate-600">
                        Topic Mastery Progress
                      </p>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500" />
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                        <TrendingUp
                          className="h-3.5 w-3.5 text-teal-600"
                          aria-hidden="true"
                        />
                        <span>Ready for next practice set</span>
                      </div>
                    </div>

                    {/* Smart Study Plan Card */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <CalendarCheck2
                          className="h-3.5 w-3.5 text-indigo-600"
                          aria-hidden="true"
                        />
                        <span>Today&apos;s Plan</span>
                      </div>
                      <ul className="mt-2.5 space-y-2">
                        {STUDY_PLAN_ITEMS.map((item) => (
                          <li
                            key={item.task}
                            className="flex items-center gap-2 text-xs text-slate-600"
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                item.done
                                  ? 'bg-teal-600 text-white'
                                  : 'border border-slate-300 bg-white'
                              }`}
                            >
                              {item.done && (
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              )}
                            </span>
                            <span className={item.done ? 'line-through opacity-75' : ''}>
                              {item.task}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Accent Pill */}
              <div className="animate-float-slow mt-4 inline-flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-lg sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Personalized Learning
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Built for SDG 4 Quality Education
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
