import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ChevronRight } from 'lucide-react'

/* Map path segments → human labels */
const LABELS = {
  mission:     'Our Mission',
  initiatives: 'Initiatives',
  internships: 'Internships',
}

function buildCrumbs(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  const crumbs = [{ label: 'Home', to: '/' }]
  let path = ''
  for (const seg of segments) {
    path += `/${seg}`
    crumbs.push({ label: LABELS[seg] ?? seg.replace(/-/g, ' '), to: path })
  }
  return crumbs
}

export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const crumbs = buildCrumbs(pathname)

  /* Don't render on home page */
  if (crumbs.length <= 1) return null

  return (
    <motion.nav
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1,  y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      aria-label="Breadcrumb"
      className="bg-gray-50 border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center gap-1 h-9 text-xs">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1
            return (
              <li key={crumb.to} className="flex items-center gap-1">
                {i > 0 && <ChevronRight size={12} className="text-gray-300 flex-shrink-0" />}
                {isLast ? (
                  <span className="font-semibold text-blue-900 capitalize">{crumb.label}</span>
                ) : (
                  <Link
                    to={crumb.to}
                    className="flex items-center gap-1 text-gray-400 hover:text-orange-500 transition-colors font-medium capitalize"
                  >
                    {i === 0 && <Home size={12} />}
                    {crumb.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </motion.nav>
  )
}
