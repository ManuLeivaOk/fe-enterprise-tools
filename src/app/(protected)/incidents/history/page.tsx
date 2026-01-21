'use client'

import { useState } from 'react'
import {
  MoreHorizontal,
  Calendar,
  Layers,
  ShieldAlert,
  Activity,
  Edit2,
  X,
  Eye,
  Trash2,
  Download,
} from 'lucide-react'
import { RoleGuard } from '../../../../components/auth/RoleGuard'
import { useLanguage } from '../../../../context/LanguageContext'
import { cn } from '../../../../lib/utils'

const MOCK_INCIDENTS = [
  {
    id: 'INC-001',
    type: 'Seguridad e Higiene',
    sector: 'Planta de Producción',
    gravity: 'Crítico',
    status: 'Abierto',
    date: '2024-05-20',
    author: 'Juan Pérez',
  },
  {
    id: 'INC-002',
    type: 'Falla Técnica',
    sector: 'Depósito A',
    gravity: 'Bajo',
    status: 'Cerrado',
    date: '2024-05-19',
    author: 'Maria Gómez',
  },
  {
    id: 'INC-003',
    type: 'Ambiental',
    sector: 'Logística',
    gravity: 'Medio',
    status: 'En Proceso',
    date: '2024-05-18',
    author: 'Alex Rivera',
  },
  {
    id: 'INC-004',
    type: 'Seguridad Patrimonial',
    sector: 'Administración',
    gravity: 'Alto',
    status: 'Abierto',
    date: '2024-05-17',
    author: 'Juan Pérez',
  },
  {
    id: 'INC-005',
    type: 'Falla Técnica',
    sector: 'Planta de Producción',
    gravity: 'Bajo',
    status: 'Cerrado',
    date: '2024-05-15',
    author: 'Ricardo Soto',
  },
]

export default function IncidentHistory() {
  const { t } = useLanguage()
  const [selectedIncident, setSelectedIncident] = useState<any>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const openDetail = (incident: any) => {
    setSelectedIncident(incident)
    setIsDrawerOpen(true)
    setActiveMenu(null)
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {t('history.title')}
          </h1>
          <p className="text-slate-500">{t('history.subtitle')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
          <Download size={18} className="text-blue-600" /> {t('history.export')}
        </button>
      </div>

      {/* Barra de Filtros (Se mantiene igual) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end gap-6">
          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
                <Calendar size={12} /> {t('history.filters.from')}
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500/10 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
                <Calendar size={12} /> {t('history.filters.to')}
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500/10 transition-all"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {['today', 'week', 'month'].map((key) => (
              <button
                key={key}
                className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
              >
                {t(`history.filters.${key}`)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-50">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
              <Activity size={12} /> Estado
            </label>
            <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none transition-all">
              <option>Todos los estados</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
              <Layers size={12} /> Sector
            </label>
            <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none transition-all">
              <option>Todos los sectores</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase ml-1 flex items-center gap-1">
              <ShieldAlert size={12} /> Gravedad
            </label>
            <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none transition-all">
              <option>Cualquier gravedad</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-visible">
        <div className="min-w-full inline-block align-middle">
          <div className="overflow-hidden rounded-2xl">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Sector
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Gravedad
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-50">
                {MOCK_INCIDENTS.map((inc) => (
                  <tr
                    key={inc.id}
                    className="hover:bg-slate-50/50 transition-colors group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                      {inc.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-700">
                          {inc.type}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {inc.date}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {inc.sector}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          'px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border',
                          inc.gravity === 'Crítico'
                            ? 'bg-red-50 text-red-600 border-red-100'
                            : 'bg-emerald-50 text-emerald-600 border-emerald-100',
                        )}
                      >
                        {inc.gravity}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex items-center gap-1.5 text-sm text-slate-600">
                        <span
                          className={cn(
                            'w-1.5 h-1.5 rounded-full',
                            inc.status === 'Abierto'
                              ? 'bg-blue-500 animate-pulse'
                              : 'bg-slate-300',
                          )}
                        />
                        {inc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                      <button
                        onClick={() =>
                          setActiveMenu(activeMenu === inc.id ? null : inc.id)
                        }
                        className="p-2 hover:bg-slate-100 rounded-lg transition-all text-slate-400 hover:text-slate-600"
                      >
                        <MoreHorizontal size={20} />
                      </button>

                      {activeMenu === inc.id && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setActiveMenu(null)}
                          ></div>
                          <div className="absolute right-6 top-10 w-44 bg-white border border-slate-100 shadow-xl rounded-xl z-20 py-1.5 animate-in fade-in zoom-in duration-200 text-left">
                            {/* Ver detalle siempre disponible */}
                            <button
                              onClick={() => openDetail(inc)}
                              className="w-full flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            >
                              <Eye size={16} /> Ver detalle
                            </button>

                            {/* Acciones solo para ADMIN */}
                            <RoleGuard onlyAdmin>
                              <button className="w-full flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                <Edit2 size={16} /> Editar
                              </button>
                              <div className="h-px bg-slate-100 my-1" />
                              <button className="w-full flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 transition-colors font-semibold text-sm">
                                <Trash2 size={16} /> Eliminar
                              </button>
                            </RoleGuard>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Drawer Lateral */}
      {isDrawerOpen && selectedIncident && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />
          <aside className="fixed inset-y-0 right-0 w-full max-w-lg bg-white z-[60] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">
                Detalle: {selectedIncident.id}
              </h2>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <X size={24} className="text-slate-400" />
              </button>
            </div>
            <div className="flex-1 p-8 overflow-y-auto space-y-8">
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-xs font-bold text-blue-600 uppercase mb-1">
                  Tipo de Incidente
                </p>
                <p className="text-lg font-bold text-slate-800">
                  {selectedIncident.type}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">
                    Sector
                  </p>
                  <p className="font-semibold text-slate-700">
                    {selectedIncident.sector}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">
                    Gravedad
                  </p>
                  <p className="font-semibold text-red-600">
                    {selectedIncident.gravity}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Autor del Reporte
                </p>
                <p className="text-sm font-medium text-slate-700">
                  {selectedIncident.author}
                </p>
              </div>
            </div>

            {/* Acciones del Drawer protegidas por rol */}
            <div className="p-6 border-t border-slate-100 bg-slate-50/50">
              <RoleGuard onlyAdmin>
                <button className="w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-[0.98]">
                  Resolver Ahora
                </button>
              </RoleGuard>
              <RoleGuard onlyAdmin={false}>
                <p className="text-center text-xs text-slate-400 italic">
                  Solo personal administrativo puede gestionar la resolución.
                </p>
              </RoleGuard>
            </div>
          </aside>
        </>
      )}
    </div>
  )
}
