'use client'

import {
  GraduationCap,
  Award,
  Users,
  AlertCircle,
  ChevronRight,
  BookOpen,
} from 'lucide-react'
import { cn } from '@/app/lib/utils'

const COURSES = [
  {
    id: 1,
    title: 'Seguridad en Altura Nivel 1',
    category: 'Seguridad Industrial',
    progress: 85,
    enrolled: 42,
    status: 'En curso',
    thumbnail: 'SI',
  },
  {
    id: 2,
    title: 'Primeros Auxilios y RCP',
    category: 'Salud',
    progress: 100,
    enrolled: 120,
    status: 'Completado',
    thumbnail: 'SA',
  },
  {
    id: 3,
    title: 'Manejo de Autoelevadores',
    category: 'Logística',
    progress: 30,
    enrolled: 15,
    status: 'Crítico',
    thumbnail: 'LO',
  },
]

export default function TrainingModule() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <GraduationCap className="text-blue-600" /> Centro de Capacitación
          </h1>
          <p className="text-slate-500 font-medium">
            Formación continua y certificaciones de cumplimiento.
          </p>
        </div>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2">
          <BookOpen size={18} /> Crear Nuevo Curso
        </button>
      </div>

      {/* Grid de Contenido */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar de Cumplimiento (Compliance) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 p-6 rounded-[2rem] text-white shadow-xl">
            <h3 className="text-sm font-bold opacity-60 uppercase mb-4 tracking-widest">
              Cumplimiento Global
            </h3>
            <div className="text-4xl font-black mb-2">78%</div>
            <div className="h-2 w-full bg-white/10 rounded-full mb-6 overflow-hidden">
              <div className="h-full bg-blue-500 w-[78%] rounded-full shadow-[0_0_12px_rgba(59,130,246,0.5)]" />
            </div>
            <div className="space-y-4">
              <ComplianceItem
                icon={<Award size={14} />}
                label="Certificados Activos"
                value="184"
              />
              <ComplianceItem
                icon={<AlertCircle size={14} />}
                label="Vencimientos Próximos"
                value="12"
                color="text-amber-400"
              />
            </div>
          </div>

          {/* Ranking de Sectores más capacitados */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 text-sm">
              Líderes por Sector
            </h4>
            <div className="space-y-4">
              {['Admin', 'Planta A', 'Logística'].map((s, i) => (
                <div key={s} className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{s}</span>
                  <span className="text-xs font-black text-slate-800">
                    {100 - i * 10}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Listado de Cursos */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group border-b-4 border-b-transparent hover:border-b-blue-500"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-blue-600 font-black text-lg group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {course.thumbnail}
                  </div>
                  <span
                    className={cn(
                      'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border',
                      course.status === 'Completado'
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                        : course.status === 'Crítico'
                          ? 'bg-red-50 text-red-600 border-red-100'
                          : 'bg-blue-50 text-blue-600 border-blue-100',
                    )}
                  >
                    {course.status}
                  </span>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    {course.category}
                  </p>
                  <h3 className="text-lg font-bold text-slate-800 leading-tight">
                    {course.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-500">Progreso General</span>
                    <span className="text-slate-800">{course.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-1000',
                        course.progress === 100
                          ? 'bg-emerald-500'
                          : 'bg-blue-600',
                      )}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
                      <Users size={14} /> {course.enrolled} inscriptos
                    </div>
                    <button className="p-2 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// --- SUBCOMPONENTES ---

function ComplianceItem({ icon, label, value, color = 'text-white' }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
        {icon} {label}
      </div>
      <span className={cn('text-sm font-black', color)}>{value}</span>
    </div>
  )
}
