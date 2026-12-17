function FeatureCard({ icon: Icon, title, description, accent = 'indigo', tag }) {
  const accentStyles =
    accent === 'teal'
      ? {
          iconBg: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white',
          badge: 'bg-teal-50 text-teal-700',
          border: 'hover:border-teal-200',
        }
      : {
          iconBg:
            'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
          badge: 'bg-indigo-50 text-indigo-700',
          border: 'hover:border-indigo-200',
        }

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${accentStyles.border}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${accentStyles.iconBg}`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        {tag && (
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${accentStyles.badge}`}
          >
            {tag}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
        {description}
      </p>
    </article>
  )
}

export default FeatureCard
