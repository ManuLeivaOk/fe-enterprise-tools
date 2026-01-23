"use client";

import React from "react";
import { 
  BarChart3, TrendingUp, Users2, CalendarCheck, 
  ArrowUpRight, ArrowDownRight, AlertTriangle, ChevronRight 
} from "lucide-react";
import { cn } from "../../../../lib/utils";

// Mock de datos para las gráficas (Simulando una semana)
const WEEKLY_STATS = [
  { day: "Lun", present: 92, absent: 8 },
  { day: "Mar", present: 95, absent: 5 },
  { day: "Mie", present: 94, absent: 6 },
  { day: "Jue", present: 88, absent: 12 }, // Notar caída
  { day: "Vie", present: 90, absent: 10 },
];

const SECTOR_RANKING = [
  { name: "Planta A", rate: 98, status: "excellent" },
  { name: "Logística", rate: 91, status: "good" },
  { name: "Mantenimiento", rate: 75, status: "warning" },
  { name: "Administración", rate: 94, status: "good" },
];

export default function PresentismoDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Título y Filtro Rápido */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard de Presentismo</h1>
          <p className="text-slate-500 font-medium italic">Análisis de asistencia en tiempo real</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-slate-100 shadow-sm">
          {["Hoy", "Semana", "Mes"].map((period) => (
            <button key={period} className={cn(
              "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
              period === "Semana" ? "bg-blue-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"
            )}>
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs Principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          title="Tasa de Asistencia" 
          value="92.4%" 
          trend="+1.2%" 
          isUp={true} 
          icon={<CalendarCheck className="text-emerald-600" size={20} />} 
        />
        <KpiCard 
          title="Promedio Tardanzas" 
          value="12 min" 
          trend="-4 min" 
          isUp={false} 
          icon={<TrendingUp className="text-blue-600" size={20} />} 
        />
        <KpiCard 
          title="Alertas Críticas" 
          value="03" 
          trend="Sin cambio" 
          isUp={null} 
          icon={<AlertTriangle className="text-amber-600" size={20} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Gráfico de Barras - Tendencia Semanal (Visualización CSS) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-600" /> Histórico de Asistencia (%)
            </h3>
          </div>
          <div className="flex items-end justify-between h-48 gap-4 px-4">
            {WEEKLY_STATS.map((item) => (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-3 group">
                <div className="w-full relative flex flex-col justify-end gap-1 h-full">
                  {/* Barra Ausentismo */}
                  <div 
                    style={{ height: `${item.absent}%` }} 
                    className="w-full bg-slate-100 rounded-t-lg group-hover:bg-red-100 transition-colors"
                  />
                  {/* Barra Presentismo */}
                  <div 
                    style={{ height: `${item.present}%` }} 
                    className="w-full bg-blue-600 rounded-t-lg shadow-lg shadow-blue-100 group-hover:bg-blue-500 transition-all cursor-pointer"
                  />
                </div>
                <span className="text-xs font-bold text-slate-400">{item.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-6 border-t border-slate-50 pt-6">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <div className="w-3 h-3 bg-blue-600 rounded-sm" /> Presentes
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <div className="w-3 h-3 bg-slate-100 rounded-sm" /> Ausentes
            </div>
          </div>
        </div>

        {/* Ranking por Sector */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Users2 size={18} className="text-blue-600" /> Desempeño por Sector
          </h3>
          <div className="space-y-6">
            {SECTOR_RANKING.map((sector) => (
              <div key={sector.name} className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-700">{sector.name}</span>
                  <span className={cn(
                    sector.status === "warning" ? "text-red-600" : "text-emerald-600"
                  )}>{sector.rate}%</span>
                </div>
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      sector.status === "warning" ? "bg-red-500" : "bg-emerald-500"
                    )}
                    style={{ width: `${sector.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-slate-50 text-slate-500 rounded-2xl text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
            Ver reporte detallado <ChevronRight size={14} />
          </button>
        </div>

      </div>
    </div>
  );
}

// --- SUBCOMPONENTES ---

function KpiCard({ title, value, trend, isUp, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:border-blue-200 transition-all">
      <div className="flex justify-between items-start">
        <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">
          {icon}
        </div>
        {isUp !== null && (
          <div className={cn(
            "flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg",
            isUp ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
          )}>
            {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {trend}
          </div>
        )}
      </div>
      <div className="mt-5">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <h2 className="text-3xl font-black text-slate-800 mt-1">{value}</h2>
      </div>
    </div>
  );
}