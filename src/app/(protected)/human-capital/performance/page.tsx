'use client'

import React, { useState } from 'react'
import {
  Star,
  Target,
  TrendingUp,
  MessageSquare,
  ChevronRight,
  Plus,
  Award,
  Briefcase,
  ThumbsUp,
  Zap,
  HelpCircle,
} from 'lucide-react'
import { cn } from '@/app/lib/utils'
// Si usas recharts para el gráfico de radar:
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'

const PERFORMANCE_DATA = [
  { subject: 'Seguridad', A: 100, fullMark: 100 },
  { subject: 'Productividad', A: 85, fullMark: 100 },
  { subject: 'Trabajo en Equipo', A: 70, fullMark: 100 },
  { subject: 'Puntualidad', A: 90, fullMark: 100 },
  { subject: 'Liderazgo', A: 60, fullMark: 100 },
]

export default function PerformanceReviews() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header con CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Star className="text-amber-500 fill-amber-500" /> Evaluación de
            Desempeño
          </h1>
          <p className="text-slate-500 font-medium">
            Ciclo de revisión anual Q1 2026
          </p>
        </div>
        <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2">
          <Plus size={18} /> Iniciar Nueva Evaluación
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna Izquierda: Análisis de Competencias (Radar) */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center">
          <h3 className="font-bold text-slate-800 mb-6 self-start flex items-center gap-2">
            <Zap size={18} className="text-blue-600" /> Perfil de Competencias
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="80%"
                data={PERFORMANCE_DATA}
              >
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                />
                <Radar
                  name="Carlos Fontana"
                  dataKey="A"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 w-full space-y-3">
            <div className="p-4 bg-slate-50 rounded-2xl flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500">
                Puntaje General
              </span>
              <span className="text-xl font-black text-blue-600">8.4 / 10</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Objetivos y Feedback */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tracker de Objetivos OKRs */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Target size={18} className="text-emerald-500" /> Objetivos de
              Resultados (OKRs)
            </h3>
            <div className="space-y-6">
              <OKRItem
                title="Reducción de incidentes en Planta A"
                progress={100}
                status="Logrado"
                color="bg-emerald-500"
              />
              <OKRItem
                title="Certificación técnica Nivel 2"
                progress={65}
                status="En progreso"
                color="bg-blue-500"
              />
              <OKRItem
                title="Eficiencia operativa de línea"
                progress={40}
                status="En riesgo"
                color="bg-amber-500"
              />
            </div>
          </div>

          {/* Historial de Evaluaciones y Feedback */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <MessageSquare size={18} className="text-indigo-500" /> Notas de
              Feedback
            </h3>
            <div className="space-y-4">
              <FeedbackCard
                author="Ing. Roberto Gomez"
                role="Gerente de Planta"
                text="Carlos ha demostrado un compromiso excepcional con la seguridad. Su liderazgo en el equipo de brigada es notable."
                date="Hace 2 días"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- SUBCOMPONENTES ---

function OKRItem({ title, progress, status, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-bold text-slate-700">{title}</span>
        <span
          className={cn(
            'px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-tighter text-white',
            color
          )}
        >
          {status}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1 h-2 bg-slate-50 rounded-full overflow-hidden">
          <div
            className={cn('h-full transition-all duration-1000', color)}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-black text-slate-400 w-8">
          {progress}%
        </span>
      </div>
    </div>
  )
}

function FeedbackCard({ author, role, text, date }: any) {
  return (
    <div className="p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 relative">
      <p className="text-sm italic text-slate-600 mb-4 leading-relaxed">
        {text}
      </p>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-[10px] font-bold">
            RG
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800">{author}</p>
            <p className="text-[10px] text-slate-400 font-medium">{role}</p>
          </div>
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          {date}
        </span>
      </div>
    </div>
  )
}
