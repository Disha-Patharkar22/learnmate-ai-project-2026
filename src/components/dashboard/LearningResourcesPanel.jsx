import { useState } from 'react'
import { BookOpen, Compass, FileText, Layers } from 'lucide-react'

/**
 * Displays study resource templates filtered by the learner's selected subjects.
 */
function LearningResourcesPanel({ profile }) {
  const subjects = Array.isArray(profile?.subjects_of_interest)
    ? profile.subjects_of_interest
    : []
  const learningStyle = profile?.preferred_learning_style || 'Visual'

  const [selectedFilter, setSelectedFilter] = useState('All')

  const resourceItems = subjects.flatMap((subject) => [
    {
      id: `${subject}-guide`,
      subject,
      type: `${learningStyle} Guide`,
      title: `${subject}: Core Concept Summary`,
      description: `Structured ${learningStyle.toLowerCase()} overview covering foundational principles and key terms in ${subject}.`,
      icon: BookOpen,
    },
    {
      id: `${subject}-checklist`,
      subject,
      type: 'Revision Sheet',
      title: `${subject}: Quick Recall Notes`,
      description: `Bite-sized revision checklist designed to reinforce long-term retention for ${subject}.`,
      icon: FileText,
    },
  ])

  const filteredResources =
    selectedFilter === 'All'
      ? resourceItems
      : resourceItems.filter((item) => item.subject === selectedFilter)

  return (
    <section
      aria-labelledby="learning-resources-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="learning-resources-heading"
              className="text-base font-bold text-slate-900"
            >
              Learning Resources
            </h3>
            <p className="text-xs text-slate-500">
              Curated study guides matched to your subjects
            </p>
          </div>
        </div>
      </div>

      {/* Subject Filter Chips */}
      {subjects.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {['All', ...subjects].map((subject) => {
            const active = selectedFilter === subject
            return (
              <button
                key={subject}
                type="button"
                onClick={() => setSelectedFilter(subject)}
                aria-pressed={active}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {subject === 'All' ? 'All Subjects' : subject}
              </button>
            )
          })}
        </div>
      )}

      {/* Resource Cards or Empty State */}
      {filteredResources.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => {
            const Icon = resource.icon
            return (
              <article
                key={resource.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 transition-all hover:border-indigo-200 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                      {resource.subject}
                    </span>
                    <Icon
                      className="h-4 w-4 text-teal-600"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-slate-900">
                    {resource.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {resource.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3 text-[11px] font-semibold text-teal-700">
                  <span>{resource.type}</span>
                  <span>Ready to study</span>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-8 text-center">
          <Compass className="h-6 w-6 text-slate-400" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-slate-700">
            No learning resources available yet
          </p>
          <p className="mt-1 max-w-sm text-xs text-slate-500">
            Resources appear automatically based on the subjects selected in
            your learner profile.
          </p>
        </div>
      )}
    </section>
  )
}

export default LearningResourcesPanel
