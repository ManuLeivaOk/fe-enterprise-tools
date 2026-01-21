"use client";

import React, { useState } from "react";
import { 
  User, Shield, Award, Calendar, 
  AlertTriangle, FileText, Download,
  ExternalLink, Mail, Phone, MapPin,
  Clock, CheckCircle2
} from "lucide-react";
import { cn } from "@/app/lib/utils";

export default function EmployeeFile() {
  const [activeTab, setActiveTab] = useState("Capacitaciones");

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      
      {/* Header / Ficha de Perfil */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden">
        {/* Decoración de fondo */}
        <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
            <User size={180} />
        </div>

        <div className="relative">
          <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-100">
            CF
          </div>
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 border-4 border-white w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm">
            <CheckCircle2 size={18} />
          </div>
        </div>

        <div className="flex-1 space-y-4 text-center md:text-left">
          <div>
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">Carlos Fontana</h1>
              <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest">Legajo #8824</span>
            </div>
            <p className="text-blue-600 font-bold">Operario Senior de Planta • <span className="text-slate-400">Planta A - Turno Mañana</span></p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-1.5"><Mail size={14}/> c.fontana@empresa.com</span>
            <span className="flex items-center gap-1.5"><Phone size={14}/> +54 9 11 4455-6677</span>
            <span className="flex items-center gap-1.5"><MapPin size={14}/> Pilar, Buenos Aires</span>
          </div>

          <div className="flex gap-2 pt-2">
            <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
                <Download size={14}/> Descargar Legajo Completo
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Panel Izquierdo: Resumen de Salud y Seguridad (HSE) */}
        <div className="space-y-6">
          <div className="bg-red-50 p-6 rounded-[2rem] border border-red-100">
            <h3 className="text-red-800 font-bold flex items-center gap-2 mb-4">
              <AlertTriangle size={18} /> Incidentes y Seguridad
            </h3>
            <div className="space-y-3">
              <div className="bg-white/60 p-3 rounded-xl flex justify-between items-center border border-red-200/50">
                <span className="text-xs font-bold text-red-700 tracking-tight">Incidentes Reportados</span>
                <span className="text-lg font-black text-red-800">02</span>
              </div>
              <div className="bg-white/60 p-3 rounded-xl flex justify-between items-center border border-red-200/50">
                <span className="text-xs font-bold text-red-700 tracking-tight">Días de Baja</span>
                <span className="text-lg font-black text-red-800">05</span>
              </div>
              <button className="w-full py-2 text-[10px] font-black uppercase text-red-600 hover:underline">Ver detalles del historial</button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <h3 className="text-slate-800 font-bold flex items-center gap-2 mb-4">
              <Calendar size={18} className="text-blue-600" /> Asistencia y Vacaciones
            </h3>
            <div className="space-y-4">
                <div className="flex justify-between items-end">
                    <p className="text-xs font-bold text-slate-400">Saldo Vacaciones 2024</p>
                    <p className="text-xl font-black text-slate-800">14 <span className="text-[10px] text-slate-400">DÍAS</span></p>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[60%] rounded-full" />
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed italic">Próximo periodo sugerido: 15 de Junio - 29 de Junio</p>
            </div>
          </div>
        </div>

        {/* Panel Derecho: Tabs de Información Detallada */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="flex border-b border-slate-50 bg-slate-50/30">
            {["Capacitaciones", "Documentación", "Desempeño"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-8 py-5 text-xs font-black uppercase tracking-widest transition-all relative",
                  activeTab === tab ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                )}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 animate-in fade-in zoom-in" />}
              </button>
            ))}
          </div>

          <div className="p-8 flex-1">
            {activeTab === "Capacitaciones" && (
              <div className="space-y-6">
                {[
                  { title: "Manejo de Sustancias Químicas", date: "15 May 2024", score: "98/100", status: "Aprobado" },
                  { title: "Brigada de Incendios", date: "02 Feb 2024", score: "100/100", status: "Aprobado" },
                  { title: "ISO 9001: Gestión de Calidad", date: "Pendiente", score: "N/A", status: "Vencido" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-slate-50 rounded-2xl hover:border-blue-100 hover:bg-blue-50/10 transition-all group">
                    <div className="flex items-center gap-4">
                        <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center",
                            item.status === "Aprobado" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                        )}>
                            <Award size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-800">{item.title}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.date} • Puntaje: {item.score}</p>
                        </div>
                    </div>
                    <button className="p-2 text-slate-300 group-hover:text-blue-600 transition-colors">
                        <ExternalLink size={18} />
                    </button>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl text-xs font-bold text-slate-400 hover:bg-slate-50 transition-all">
                    + Asignar Nueva Capacitación
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}