"use client";

import React from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, Legend 
} from "recharts";
import { 
  TrendingUp, AlertTriangle, CheckCircle2, Clock, 
  MapPin, Zap, ArrowUpRight, ArrowDownRight 
} from "lucide-react";
import { cn } from "@/app/lib/utils";

// --- DATOS MOCK PARA GRÁFICOS ---
const INCIDENTS_BY_DAY = [
  { day: "Lun", total: 4 }, { day: "Mar", total: 7 }, { day: "Mie", total: 5 },
  { day: "Jue", total: 12 }, { day: "Vie", total: 8 }, { day: "Sab", total: 2 }, { day: "Dom", total: 1 }
];

const INCIDENTS_BY_SECTOR = [
  { name: "Planta A", value: 400 }, { name: "Depósito", value: 300 },
  { name: "Logística", value: 200 }, { name: "Admin", value: 100 }
];

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981"];

export default function IncidentsDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      
      {/* 1. SECCIÓN DE KPIS (TARJETAS RÁPIDAS) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Incidentes Totales" 
          value="39" 
          trend="+12%" 
          trendUp={true} 
          icon={<AlertTriangle className="text-amber-500" />} 
          subtitle="Últimos 30 días"
        />
        <StatCard 
          title="Tasa de Resolución" 
          value="84%" 
          trend="-2%" 
          trendUp={false} 
          icon={<CheckCircle2 className="text-emerald-500" />} 
          subtitle="En tiempo y forma"
        />
        <StatCard 
          title="Tiempo Promedio" 
          value="4.2h" 
          trend="-15%" 
          trendUp={false} 
          icon={<Clock className="text-blue-500" />} 
          subtitle="Respuesta inicial"
        />
        <StatCard 
          title="Sector Crítico" 
          value="Planta A" 
          icon={<MapPin className="text-red-500" />} 
          subtitle="6 incidentes hoy"
          isHighlight
        />
      </div>

      {/* 2. GRÁFICOS PRINCIPALES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Gráfico de Líneas - Tendencia Semanal */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-600" /> Fluctuación Semanal
            </h3>
            <select className="text-xs font-bold bg-slate-50 border-none rounded-lg p-1 text-slate-500">
              <option>Esta semana</option>
              <option>Mes pasado</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={INCIDENTS_BY_DAY}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#3b82f6" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: "#3b82f6", strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 8 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Barras - Por Sectores */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Zap size={18} className="text-amber-500" /> Distribución por Sector
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INCIDENTS_BY_SECTOR} layout="vertical" margin={{ left: -20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12, fontWeight: 600}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 10, 10, 0]} barSize={30}>
                  {INCIDENTS_BY_SECTOR.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. ÚLTIMA FILA: SEVERIDAD Y RECIENTES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pie Chart de Severidad */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
          <h3 className="font-bold text-slate-800 mb-4 self-start">Severidad de Casos</h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={INCIDENTS_BY_SECTOR} 
                  innerRadius={60} 
                  outerRadius={80} 
                  paddingAngle={5} 
                  dataKey="value"
                >
                  {INCIDENTS_BY_SECTOR.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-4">
             <LegendItem color="#3b82f6" label="Crítico" />
             <LegendItem color="#ef4444" label="Alto" />
             <LegendItem color="#f59e0b" label="Medio" />
             <LegendItem color="#10b981" label="Bajo" />
          </div>
        </div>

        {/* Tabla de Alertas Recientes */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Alertas de Alta Prioridad</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-10 bg-red-500 rounded-full" />
                  <div>
                    <p className="font-bold text-slate-700 text-sm">Falla eléctrica en Generador B</p>
                    <p className="text-xs text-slate-400">Planta de Producción • Hace 15 min</p>
                  </div>
                </div>
                <button className="text-blue-600 text-xs font-bold hover:underline">Gestionar</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- COMPONENTES AUXILIARES ---

function StatCard({ title, value, trend, trendUp, icon, subtitle, isHighlight = false }: any) {
  return (
    <div className={cn(
      "p-6 rounded-3xl border transition-all hover:shadow-md",
      isHighlight ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-100 text-slate-800"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-2 rounded-xl", isHighlight ? "bg-white/10" : "bg-slate-50")}>
          {icon}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center text-xs font-bold",
            trendUp ? "text-emerald-500" : "text-red-500"
          )}>
            {trendUp ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
            {trend}
          </div>
        )}
      </div>
      <div>
        <p className={cn("text-xs font-bold uppercase tracking-wider opacity-60")}>{title}</p>
        <h2 className="text-3xl font-black mt-1">{value}</h2>
        <p className="text-[11px] mt-2 opacity-50 font-medium">{subtitle}</p>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 p-3 rounded-xl shadow-xl border border-slate-800">
        <p className="text-xs font-bold text-white">{`${payload[0].value} incidentes`}</p>
      </div>
    );
  }
  return null;
};

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-xs font-semibold text-slate-500">{label}</span>
    </div>
  );
}