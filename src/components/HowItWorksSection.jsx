import { Sparkles, Target, TrendingUp } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: Target,
    title: 'Choose what you want to learn.',
    description:
      'Pick a subject, chapter, or difficult concept you want to focus on and set your study goal in seconds.',
    accent: 'indigo',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Learn and practise with AI.',
    description:
      'Explore guided explanations from the AI Concept Tutor and reinforce your knowledge with tailored practice quizzes.',
    accent: 'teal',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Track your progress and improve.',
    description:
      'Review your quiz performance, spot weak areas early, and follow your study plan to build lasting mastery.',
    accent: 'indigo',
  },
]

function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-slate-200/70 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Three simple steps to better learning
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Go from confusion to clarity with a clear workflow designed around how
            students actually study.
          </p>
        </div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* Connector line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-gradient-to-r from-indigo-200 via-teal-200 to-indigo-200 md:block"
          />

          {STEPS.map((step) => {
            const Icon = step.icon
            const isTeal = step.accent === 'teal'
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative z-10 flex items-center justify-center">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${
                      isTeal
                        ? 'bg-teal-600 text-white'
                        : 'bg-indigo-600 text-white'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`absolute -right-3 -top-2 rounded-full border border-white px-2 py-0.5 text-[11px] font-bold shadow-xs ${
                      isTeal
                        ? 'bg-teal-50 text-teal-700'
                        : 'bg-indigo-50 text-indigo-700'
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
