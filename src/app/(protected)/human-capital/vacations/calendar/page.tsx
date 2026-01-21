"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { cn } from "@/app/lib/utils";

// Mock de datos: Personas y sus rangos de vacaciones en Junio
const GANTT_DATA = [
  { id: 1, name: "Carlos Fontana", sector: "Planta A", start: 1, end: 12, status: "aprobado" },
  { id: 2, name: "Lucía Méndez", sector: "Logística", start: 10, end: 20, status: "pendiente" },
  { id: 3, name: "Marcos Paz", sector: "Planta A", start: 15, end: 25, status: "aprobado" },
  { id: 4, name: "Sofía Ortega", sector: "Admin", start: 5, end: 15, status: "aprobado" },
  { id: 5, name: "Andrés Villa", sector: "Planta A", start: 12, end: 18, status: "pendiente" },
];

// Generamos los días del mes (Junio como ejemplo)
const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

export default function VacationsGantt() {
  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header del Gantt */}
      <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-800 tracking-tight">Cronograma Operativo</h3>
          <p className="text-sm text-slate-400 font-medium">Junio 2024 • Vista de Superposición</p>
        </div>
        
        <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-2xl">
          <button className="p-2 hover:bg-white rounded-xl transition-all"><ChevronLeft size={18}/></button>
          <span className="text-sm font-bold px-4 text-slate-700 uppercase tracking-widest">Junio</span>
          <button className="p-2 hover:bg-white rounded-xl transition-all"><ChevronRight size={18}/></button>
        </div>
      </div>

      {/* Área del Gráfico */}
      <div className="overflow-x-auto">
        <div className="min-w-[1000px] p-8">
          
          {/* Timeline Header (Días) */}
          <div className="flex border-b border-slate-100 mb-6 pb-2">
            <div className="w-64 shrink-0 font-black text-[10px] text-slate-400 uppercase tracking-tighter">Colaborador / Sector</div>
            <div className="flex-1 flex justify-between px-2">
              {DAYS.map(day => (
                <div key={day} className="w-full text-center text-[10px] font-bold text-slate-300">
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Filas del Gantt */}
          <div className="space-y-6">
            {GANTT_DATA.map((item) => (
              <div key={item.id} className="flex items-center group">
                {/* Info Empleado */}
                <div className="w-64 shrink-0">
                  <p className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{item.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">{item.sector}</p>
                </div>

                {/* Grid de Barras */}
                <div className="flex-1 h-8 relative flex items-center px-2">
                  {/* Líneas de fondo (Grilla) */}
                  <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20">
                    {DAYS.map(day => (
                      <div key={day} className="w-px h-full bg-slate-200" />
                    ))}
                  </div>

                  {/* La Barra de Vacaciones */}
                  <div 
                    style={{ 
                      marginLeft: `${(item.start - 1) * (100 / 30)}%`, 
                      width: `${(item.end - item.start + 1) * (100 / 30)}%` 
                    }}
                    className={cn(
                      "h-6 rounded-full relative z-10 shadow-sm transition-all duration-500 hover:scale-[1.02] cursor-pointer flex items-center px-3",
                      item.status === "aprobado" 
                        ? "bg-emerald-500 shadow-emerald-100" 
                        : "bg-amber-400 shadow-amber-100"
                    )}
                  >
                    <div className="w-full h-full absolute inset-0 bg-white/10 rounded-full" />
                    <span className="text-[9px] font-black text-white uppercase overflow-hidden whitespace-nowrap">
                      {item.end - item.start + 1} días
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Leyenda */}
      <div className="p-6 bg-slate-50/50 border-t border-slate-50 flex flex-wrap gap-6 justify-center">
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase">
          <div className="w-3 h-3 bg-emerald-500 rounded-full" /> Solicitud Aprobada
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase">
          <div className="w-3 h-3 bg-amber-400 rounded-full" /> Pendiente de Revisión
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase">
          <Info size={14} className="text-blue-500" /> Haz clic en una barra para ver detalles
        </div>
      </div>
    </div>
  );
}