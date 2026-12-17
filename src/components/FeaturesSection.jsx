import {
  BarChart3,
  BookOpen,
  CalendarClock,
  FileQuestion,
  MessageSquareText,
} from 'lucide-react'
import FeatureCard from './FeatureCard'

const FEATURES = [
  {
    icon: MessageSquareText,
    title: 'AI Concept Tutor',
    description:
      'Ask questions on any topic and receive clear, step-by-step explanations tailored to your pace and current understanding.',
    accent: 'indigo',
    tag: '24/7 Guidance',
  },
  {
    icon: FileQuestion,
    title: 'AI Quiz Generator',
    description:
      'Turn any subject or topic into custom practice quizzes with instant feedback to strengthen recall and exam readiness.',
    accent: 'teal',
    tag: 'Active Recall',
  },
  {
    icon: CalendarClock,
    title: 'Smart Study Planner',
    description:
      'Organize goals, break large syllabi into manageable daily tasks, and keep your study routine consistent without overwhelm.',
    accent: 'indigo',
    tag: 'Organized',
  },
  {
    icon: BookOpen,
    title: 'Learning Resources',
    description:
      'Access curated summaries, key takeaways, and structured study notes alongside your practice sessions in one place.',
    accent: 'teal',
    tag: 'Curated Notes',
  },
  {
    icon: BarChart3,
    title: 'Progress Tracking',
    description:
      'Monitor completed topics, quiz accuracy, and learning streaks over time so you always know what to focus on next.',
    accent: 'indigo',
    tag: 'Insights',
  },
]

function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
            Platform Features
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to master any subject
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Purpose-built study tools that combine AI explanations, active practice,
            and structured planning in a distraction-free experience.
          </p>
        </div>

        {/* Centered 3-top / 2-bottom responsive layout */}
        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
