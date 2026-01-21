'use client'

import React, { useState } from 'react'
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Clock,
  CalendarX,
  CheckCircle,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'
import { cn } from '@/app/lib/utils'
import { RoleGuard } from '../../../../components/auth/RoleGuard'
import NovedadForm from '../../../../components/human-capital/NovedadForm'

const MOCK_EMPLOYEES = [
  {
    id: 'EMP-101',
    name: 'Carlos Fontana',
    role: 'Operario Senior',
    sector: 'Planta A',
    status: 'Presente',
    avatar: 'CF',
  },
  {
    id: 'EMP-102',
    name: 'Lucía Méndez',
    role: 'Supervisor',
    sector: 'Logística',
    status: 'Ausente',
    reason: 'Médico',
    avatar: 'LM',
  },
  {
    id: 'EMP-103',
    name: 'Marcos Paz',
    role: 'Mantenimiento',
    sector: 'Planta A',
    status: 'Tardanza',
    delay: '15 min',
    avatar: 'MP',
  },
  {
    id: 'EMP-104',
    name: 'Sofía Ortega',
    role: 'Analista QC',
    sector: 'Administración',
    status: 'Vacaciones',
    avatar: 'SO',
  },
]

export default function HumanCapital() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeEmployee, setActiveEmployee] = useState(null)

  const handleOpenNovedad = (emp) => {
    setActiveEmployee(emp)
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header con Acciones Pro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Gestión de Capital Humano
          </h1>
          <p className="text-slate-500">
            Control de asistencia, novedades y nómina de personal.
          </p>
        </div>
        <RoleGuard onlyAdmin>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
            <UserPlus size={18} /> Dar de alta empleado
          </button>
        </RoleGuard>
      </div>

      {/* Stats Rápidas de Hoy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat label="Total Nómina" value="245" color="blue" />
        <QuickStat label="Presentes Hoy" value="212" color="emerald" />
        <QuickStat label="Ausencias" value="18" color="red" />
        <QuickStat label="Tardanzas" value="15" color="amber" />
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Buscar por nombre, legajo o sector..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 flex items-center gap-2 hover:bg-slate-100">
            <Filter size={16} /> Filtros
          </button>
        </div>
      </div>

      {/* Grid de Empleados (Vista tipo Card para Capital Humano) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_EMPLOYEES.map((emp) => (
          <div
            key={emp.id}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group relative"
          >
            {/* Status Badge */}
            <div className="absolute top-6 right-6">
              <StatusBadge status={emp.status} />
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {emp.avatar}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{emp.name}</h3>
                <p className="text-xs text-slate-400 font-medium">
                  {emp.id} • {emp.role}
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin size={14} className="text-slate-400" /> {emp.sector}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock size={14} className="text-slate-400" /> Turno Mañana
                (06:00 - 14:00)
              </div>
            </div>

            {/* Acciones Rápidas */}
            <div className="flex gap-2 pt-4 border-t border-slate-50">
              <button
                onClick={() => handleOpenNovedad(emp)}
                className="flex-1 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center justify-center gap-1"
              >
                <CalendarX size={14} /> Novedad
              </button>
              <button className="flex-1 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center justify-center gap-1">
                <Users size={14} /> Legajo
              </button>
            </div>
          </div>
        ))}
      </div>
      <NovedadForm
        employee={activeEmployee}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}

// --- SUBCOMPONENTES ---

function QuickStat({ label, value, color }: any) {
  const colors: any = {
    blue: 'text-blue-600 bg-blue-50',
    emerald: 'text-emerald-600 bg-emerald-50',
    red: 'text-red-600 bg-red-50',
    amber: 'text-amber-600 bg-amber-50',
  }
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        {label}
      </p>
      <div className="flex items-end justify-between mt-1">
        <h3 className="text-2xl font-black text-slate-800">{value}</h3>
        <span
          className={cn(
            'px-2 py-0.5 rounded-md text-[10px] font-bold',
            colors[color],
          )}
        >
          Hoy
        </span>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    Presente: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    Ausente: 'bg-red-50 text-red-600 border-red-100',
    Tardanza: 'bg-amber-50 text-amber-600 border-amber-100',
    Vacaciones: 'bg-blue-50 text-blue-600 border-blue-100',
  }
  return (
    <span
      className={cn(
        'px-2.5 py-1 rounded-full text-[10px] font-bold border',
        styles[status],
      )}
    >
      {status}
    </span>
  )
}
