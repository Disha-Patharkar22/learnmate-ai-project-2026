import { Globe2, GraduationCap } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
]

function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & Description */}
          <div className="max-w-sm">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                LearnMate <span className="text-indigo-600">AI</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Your personal AI learning assistant for clearer concept mastery,
              adaptive quiz practice, and organized study planning.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Navigation
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 md:flex-col md:gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-slate-600 transition-colors hover:text-indigo-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SDG 4 Reference */}
          <div className="max-w-xs rounded-2xl border border-slate-200/80 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-700">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>SDG 4 &ndash; Quality Education</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Committed to making personalized, supportive educational tools
              more accessible for learners everywhere.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} LearnMate AI. All rights reserved.</p>
          <p>Built for personalized learning &bull; UN SDG 4 Aligned</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
