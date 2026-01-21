"use client";

import React, { useState } from "react";
import { 
  X, Calendar, Clock, FileText, Upload, 
  AlertCircle, CheckCircle2, ChevronRight 
} from "lucide-react";
import { cn } from "@/app/lib/utils";

export default function NovedadForm({ employee, isOpen, onClose }: any) {
  const [type, setType] = useState("Ausencia");
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header con Info del Empleado */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
              {employee?.avatar}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">Cargar Novedad</h2>
              <p className="text-xs text-slate-500 font-medium">Personal: <span className="text-slate-700">{employee?.name}</span></p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-slate-100 shadow-sm">
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        {/* Formulario */}
        <div className="p-8 space-y-6">
          
          {/* Selector de Tipo de Novedad */}
          <div className="grid grid-cols-3 gap-3">
            {["Ausencia", "Tardanza", "Licencia"].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  "py-3 px-2 rounded-2xl border text-xs font-bold transition-all",
                  type === t 
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100" 
                    : "bg-white border-slate-100 text-slate-500 hover:border-blue-200"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {/* Fila: Fecha y Hora */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
                  <Calendar size={12} /> Fecha del evento
                </label>
                <input 
                  type="date" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                />
              </div>
              {type === "Tardanza" && (
                <div className="space-y-1.5 animate-in slide-in-from-top-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
                    <Clock size={12} /> Minutos retraso
                  </label>
                  <input 
                    type="number" 
                    placeholder="Ej: 15"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                  />
                </div>
              )}
            </div>

            {/* Motivo Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
                <AlertCircle size={12} /> Motivo / Justificación
              </label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 outline-none transition-all">
                <option>Problemas de Salud</option>
                <option>Trámites Personales</option>
                <option>Falla de Transporte</option>
                <option>Fuerza Mayor</option>
                <option>Sin Justificar</option>
              </select>
            </div>

            {/* Observaciones */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
                <FileText size={12} /> Observaciones adicionales
              </label>
              <textarea 
                rows={3}
                placeholder="Detalle breve de la novedad..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 outline-none transition-all resize-none"
              />
            </div>

            {/* Dropzone de Archivo (Mock) */}
            <div className="border-2 border-dashed border-slate-100 rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                <Upload size={18} />
              </div>
              <p className="mt-2 text-xs font-bold text-slate-500">Adjuntar Certificado o Comprobante</p>
              <p className="text-[10px] text-slate-400 mt-1">PDF, JPG hasta 5MB</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-3.5 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors"
          >
            Cancelar
          </button>
          <button 
            className="flex-1 px-4 py-3.5 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all active:scale-[0.98]"
          >
            <CheckCircle2 size={18} /> Guardar Novedad
          </button>
        </div>
      </div>
    </div>
  );
}