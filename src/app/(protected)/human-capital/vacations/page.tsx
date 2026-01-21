"use client";

import React, { useState } from "react";
import { 
  Palmtree, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  UserCheck
} from "lucide-react";
import { cn } from "@/app/lib/utils";

const MOCK_VACATIONS = [
  { id: 1, name: "Carlos Fontana", sector: "Planta A", start: "2024-06-01", end: "2024-06-15", days: 14, status: "Aprobado" },
  { id: 2, name: "Lucía Méndez", sector: "Logística", start: "2024-06-10", end: "2024-06-20", days: 10, status: "Pendiente" },
  { id: 3, name: "Marcos Paz", sector: "Planta A", start: "2024-06-12", end: "2024-06-19", days: 7, status: "Pendiente" },
  { id: 4, name: "Sofía Ortega", role: "Analista", sector: "Admin", start: "2024-05-01", end: "2024-05-15", days: 14, status: "Completado" },
];

export default function VacationsModule() {
  const [filter, setFilter] = useState("Todos");

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Palmtree className="text-emerald-500" /> Planificación de Vacaciones
          </h1>
          <p className="text-slate-500">Administra solicitudes y calendarios de descanso anual.</p>
        </div>
        <button className="px-6 py-3 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2">
          <CalendarIcon size={18} /> Nueva Solicitud
        </button>
      </div>

      {/* Grid: Saldos y Alertas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Card: Resumen de Saldos Críticos */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm col-span-1">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <UserCheck size={18} className="text-blue-600" /> Saldos Pendientes
          </h3>
          <div className="space-y-4">
            {[
              { name: "Juan Perez", days: 21, color: "bg-red-500" },
              { name: "Maria Gomez", days: 14, color: "bg-amber-500" },
              { name: "Ricardo Soto", days: 7, color: "bg-emerald-500" }
            ].map((user) => (
              <div key={user.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <span className="text-sm font-semibold text-slate-700">{user.name}</span>
                <span className={cn("px-3 py-1 rounded-lg text-white text-xs font-bold", user.color)}>
                  {user.days} días
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card: Alerta de Solapamiento (Crucial para empresas grandes) */}
        <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 shadow-sm col-span-1 lg:col-span-2 relative overflow-hidden">
            <div className="relative z-10">
                <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
                    <Clock size={18} /> Alerta de Solapamiento: Sector Planta A
                </h3>
                <p className="text-sm text-amber-700/80 mb-4">
                    Atención: <b>3 operarios</b> han solicitado vacaciones para la segunda quincena de Junio. 
                    La capacidad operativa del sector bajará al 60%.
                </p>
                <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-amber-200 border-2 border-amber-50 flex items-center justify-center text-[10px] font-bold text-amber-800">
                            OP
                        </div>
                    ))}
                    <button className="ml-4 text-xs font-bold text-amber-900 underline">Revisar Calendario</button>
                </div>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                <Clock size={120} className="text-amber-900" />
            </div>
        </div>
      </div>

      {/* Tabla de Solicitudes Recientes */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Solicitudes Recientes</h3>
          <div className="flex gap-2">
            {["Todos", "Pendiente", "Aprobado"].map(t => (
                <button 
                  key={t}
                  onClick={() => setFilter(t)}
                  className={cn(
                    "px-4 py-1.5 rounded-xl text-xs font-bold transition-all",
                    filter === t ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                  )}
                >
                    {t}
                </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-wider">Empleado</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-wider">Periodo</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-wider">Días</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-right text-[11px] font-black text-slate-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_VACATIONS.filter(v => filter === "Todos" || v.status === filter).map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-700">{v.name}</p>
                    <p className="text-[10px] text-slate-400 font-semibold">{v.sector}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md">{v.start}</span>
                      <ChevronRight size={12} className="text-slate-300" />
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md">{v.end}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-black text-slate-700">{v.days}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter border",
                      v.status === "Aprobado" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                      v.status === "Pendiente" ? "bg-amber-50 text-amber-600 border-amber-100" : 
                      "bg-slate-50 text-slate-500 border-slate-100"
                    )}>
                      {v.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <CheckCircle2 size={18} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <XCircle size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}