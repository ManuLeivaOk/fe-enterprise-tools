'use client'

import React from 'react'
import {
  ShieldAlert,
  Users,
  GraduationCap,
  ArrowRight,
  Activity,
  Zap,
  Star,
} from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/utils'

export default function HomePage() {
  const { t } = useLanguage()

  const menuButtons = [
    {
      title: t('nav.incidents'),
      desc: t('home.incidents.desc'),
      icon: <ShieldAlert size={32} />,
      href: '/incidents/new',
      color: 'from-red-500 to-orange-500',
      shadow: 'shadow-red-100',
    },
    {
      title: t('nav.human_capital'),
      desc: t('home.hr.desc'),
      icon: <Users size={32} />,
      href: '/human-capital/employee-management',
      color: 'from-blue-600 to-indigo-600',
      shadow: 'shadow-blue-100',
    },
    {
      title: t('nav.ability'),
      desc: t('home.ability.desc'),
      icon: <GraduationCap size={32} />,
      href: '/ability/trainings',
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-100',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Hero Section */}
      <div className="relative p-12 rounded-[3rem] bg-slate-900 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
          <Zap size={240} className="text-white" />
        </div>

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest">
            <Activity size={14} /> Sistema Operativo Activo
          </div>
          <h1 className="text-5xl font-black text-white tracking-tight leading-tight">
            {t('home.welcome')}, <span className="text-blue-500">Alex</span>
          </h1>
          <p className="text-slate-400 text-xl font-medium">
            {t('home.subtitle')}
          </p>
        </div>
      </div>

      {/* Botonera de Herramientas (Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {menuButtons.map((btn, idx) => (
          <a
            key={idx}
            href={btn.href}
            className={cn(
              'group relative p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl transition-all duration-500 hover:-translate-y-2',
              btn.shadow,
            )}
          >
            <div
              className={cn(
                'w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3',
                btn.color,
              )}
            >
              {btn.icon}
            </div>

            <h3 className="text-2xl font-black text-slate-800 mb-2">
              {btn.title}
            </h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              {btn.desc}
            </p>

            <div className="flex items-center gap-2 text-sm font-black text-slate-800 uppercase tracking-widest group-hover:text-blue-600 transition-colors">
              Comenzar{' '}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-2"
              />
            </div>
          </a>
        ))}
      </div>

      {/* Stats / Feedback Visual Rápido */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
              <Star size={24} fill="currentColor" />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
                {t('home.stats.active_incidents')}
              </p>
              <p className="text-3xl font-black text-slate-800">12</p>
            </div>
          </div>
          <div className="h-12 w-px bg-slate-200" />
          <div className="text-right">
            <p className="text-emerald-500 text-xs font-black uppercase tracking-widest">
              Estabilidad: 98%
            </p>
          </div>
        </div>

        <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-xl shadow-blue-100 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <GraduationCap size={24} />
            </div>
            <div>
              <p className="opacity-70 text-xs font-bold uppercase tracking-widest">
                {t('home.stats.pending_trainings')}
              </p>
              <p className="text-3xl font-black italic">05</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-white text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-colors">
            Ver todo
          </button>
        </div>
      </div>
    </div>
  )
}
