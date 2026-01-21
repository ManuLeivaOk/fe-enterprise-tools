'use client'

import { useState } from 'react'
import {
  LayoutDashboard,
  ShieldAlert,
  ChevronDown,
  LogOut,
  Menu,
  X,
  Cog,
  ShieldCheck,
  Users,
  Dumbbell,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { usePathname } from 'next/navigation'
import { RoleGuard } from '../auth/RoleGuard'
import { useLanguage } from '../../context/LanguageContext'

const navItems = [
  {
    title: 'nav.home',
    icon: <LayoutDashboard size={20} />,
    href: '/',
    adminOnly: false,
  },
  {
    title: 'nav.incidents',
    icon: <ShieldAlert size={20} />,
    isExpanded: true,
    adminOnly: false,
    children: [
      { title: 'nav.new_incident', href: '/incidents/new', adminOnly: false },
      { title: 'nav.history', href: '/incidents/history', adminOnly: false },
      { title: 'nav.dashboard', href: '/incidents/dashboard', adminOnly: true }, // SOLO ADMIN
    ],
  },
  {
    title: 'nav.human_capital',
    icon: <Users size={20} />,
    isExpanded: true,
    adminOnly: false,
    children: [
      {
        title: 'nav.employee_management',
        href: '/human-capital/employee-management',
        adminOnly: false,
      },
      {
        title: 'nav.dashboard',
        href: '/human-capital/dashboard',
        adminOnly: false,
      },
      {
        title: 'nav.vacations',
        href: '/human-capital/vacations',
        adminOnly: false,
      },
      {
        title: 'nav.employee_file',
        href: '/human-capital/employee-file',
        adminOnly: false,
      },
      {
        title: 'nav.performance',
        href: '/human-capital/performance',
        adminOnly: false,
      },
    ],
  },
  {
    title: 'nav.ability',
    icon: <Dumbbell size={20} />,
    isExpanded: true,
    adminOnly: false,
    children: [
      { title: 'nav.trainings', href: '/ability/trainings', adminOnly: false },
    ],
  },
  {
    title: 'nav.admin_panel',
    icon: <ShieldCheck size={20} />,
    href: '/admin',
    adminOnly: true, // SOLO ADMIN (Toda la categoría)
  },
]

export default function ModernSidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>(['Incidents'])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useLanguage()

  const isActive = (href: string) => pathname === href

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title) ? prev.filter((i) => i !== title) : [...prev, title],
    )
  }

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X /> : <Menu />}
      </button>

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-72 bg-slate-50 border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex flex-col h-full px-4 py-6">
          {/* Logo */}
          <div className="flex items-center gap-3 px-3 mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Cog className="text-white" size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">
              Enterprise<span className="text-blue-600">Tools</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <RoleGuard key={item.title} onlyAdmin={item.adminOnly}>
                <div className="outline-none">
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleExpand(item.title)}
                        className="w-full flex items-center justify-between px-3 py-2.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition-all duration-200 group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="group-hover:scale-110 transition-transform">
                            {item.icon}
                          </span>
                          <span className="font-medium">{t(item.title)}</span>
                        </div>
                        <ChevronDown
                          size={16}
                          className={cn(
                            'transition-transform',
                            expandedItems.includes(item.title) && 'rotate-180',
                          )}
                        />
                      </button>

                      <div
                        className={cn(
                          'mt-1 ml-4 border-l-2 border-slate-100 pl-4 space-y-1 overflow-hidden transition-all',
                          expandedItems.includes(item.title)
                            ? 'max-h-40 opacity-100'
                            : 'max-h-0 opacity-0',
                        )}
                      >
                        {item.children.map((child) => (
                          <RoleGuard
                            key={child.title}
                            onlyAdmin={child.adminOnly}
                          >
                            <a
                              href={child.href}
                              className={cn(
                                'block px-3 py-2 text-sm rounded-lg transition-colors',
                                isActive(child.href)
                                  ? 'text-blue-600 bg-blue-50 font-semibold'
                                  : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50/50',
                              )}
                            >
                              {t(child.title)}
                            </a>
                          </RoleGuard>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group',
                        isActive(item.href)
                          ? 'bg-blue-50 text-blue-700 shadow-sm shadow-blue-100'
                          : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700',
                      )}
                    >
                      <span className="group-hover:scale-110 transition-transform">
                        {item.icon}
                      </span>
                      <span className="font-medium">{t(item.title)}</span>
                    </a>
                  )}
                </div>
              </RoleGuard>
            ))}
          </nav>

          {/* Footer Profile */}
          <div className="mt-auto pt-6 border-t border-slate-200">
            <div className="flex items-center gap-3 px-3 py-4">
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                <img
                  src="https://ui-avatars.com/api/?name=Alex+Rivera&background=0D8ABC&color=fff"
                  alt="Avatar"
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 truncate">
                  Alex Rivera
                </p>
                {/* Badge visual del rol */}
                <RoleGuard onlyAdmin>
                  <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold">
                    ADMIN
                  </span>
                </RoleGuard>
              </div>
              <button className="text-slate-400 hover:text-red-500 transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
