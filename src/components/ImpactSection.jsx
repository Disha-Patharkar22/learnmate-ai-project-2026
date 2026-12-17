import { Globe2, HeartHandshake, Layers, Sparkles } from 'lucide-react'

const IMPACT_PILLARS = [
  {
    icon: Globe2,
    title: 'Accessible Anytime, Anywhere',
    description:
      'Provides on-demand academic guidance so learners have reliable support outside classroom hours.',
  },
  {
    icon: Layers,
    title: 'Adapted to Individual Pace',
    description:
      'Breaks challenging ideas into clear explanations and targeted practice suited to each student’s level.',
  },
  {
    icon: HeartHandshake,
    title: 'Empowering Independent Study',
    description:
      'Encourages curiosity, active recall, and steady study habits that build long-term confidence.',
  },
]

function ImpactSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SDG 4 &ndash; Quality Education</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Making personalized learning support more accessible for everyone
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              LearnMate AI is aligned with United Nations{' '}
              <span className="font-semibold text-slate-800">
                Sustainable Development Goal 4 (Quality Education)
              </span>
              . Not every learner has access to one-on-one tutoring or structured
              study mentoring—our goal is to bridge that gap with approachable,
              AI-assisted learning tools.
            </p>

            <div className="mt-8 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-teal-50/70 p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-sm font-extrabold text-white shadow-sm">
                  SDG 4
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Inclusive &amp; Equitable Quality Education
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Supporting self-paced understanding, regular practice, and
                    accessible study organization for students across diverse
                    learning environments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Impact Pillars */}
          <div className="space-y-4 lg:col-span-6">
            {IMPACT_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition-all duration-200 hover:border-teal-200 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-600 shadow-xs ring-1 ring-slate-200/70">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
