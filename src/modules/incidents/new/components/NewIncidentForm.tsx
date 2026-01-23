import { AlertCircle, Loader2, MapPin, Save, User } from 'lucide-react'
import { useLanguage } from '../../../../context/LanguageContext'
import { cn } from '../../../../lib/utils'
import { useRouter } from 'next/navigation'
import { Branch, Sector } from '../../../branches/hooks/useGetBranches'
import { IncidentType } from '../hooks/useGetTypesOfIncidents'
import { Dispatch, SetStateAction } from 'react'

export type IncidentFormData = {
  title: string
  branchId: string
  sectorId: string
  typeId: string
  occurredAt: string
  severity: string
  description: string
  supervisor: string
}

type NewIncidentFormProps = {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  formData: IncidentFormData
  loadingSubmit: boolean
  setFormData: Dispatch<SetStateAction<IncidentFormData>>
  branches: Branch[]
  sectors: Sector[]
  incidentTypes: IncidentType[]
}

const NewIncidentForm = ({
  incidentTypes,
  handleSubmit,
  handleChange,
  formData,
  loadingSubmit,
  setFormData,
  branches,
  sectors,
}: NewIncidentFormProps) => {
  const { t } = useLanguage()
  const router = useRouter()

  const severityLevels = [
    { key: 'low', label: t('severity.low') },
    { key: 'medium', label: t('severity.medium') },
    { key: 'high', label: t('severity.high') },
    { key: 'critical', label: t('severity.critical') },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 flex items-center gap-2 pb-2 border-b border-slate-50">
          <MapPin className="text-blue-600" size={20} />
          <h2 className="font-semibold text-slate-700">{t('incidents.form.location_time')}</h2>
        </div>

        {/* SUCURSAL */}
        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700 ">{t('incidents.form.branch')}</label>
          <select
            name="branchId" // CORREGIDO: antes era "branch"
            value={formData.branchId}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 mt-1"
          >
            <option value="">{t('incidents.form.selectBranch')}</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>{branch.name}</option>
            ))}
          </select>
        </div>

        {/* SECTOR */}
        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">{t('incidents.form.sector')}</label>
          <select
            name="sectorId" // CORREGIDO: antes era "sector"
            value={formData.sectorId}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 mt-1"
          >
            <option value="">{t('incidents.form.selectSector')}</option>
            {sectors.map((sector) => (
              <option key={sector.id} value={sector.id}>{sector.name}</option>
            ))}
          </select>
        </div>

        {/* FECHA */}
        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">{t('incidents.form.date')}</label>
          <input
            name="occurredAt"
            type="datetime-local"
            value={formData.occurredAt}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 mt-1"
          />
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 flex items-center gap-2 pb-2 border-b border-slate-50">
          <AlertCircle className="text-blue-600" size={20} />
          <h2 className="font-semibold text-slate-700">{t('incidents.form.classification')}</h2>
        </div>

        {/* TIPO DE INCIDENTE */}
        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">{t('incidents.form.type')}</label>
          <select
            name="typeId" // CORREGIDO: antes era "type"
            value={formData.typeId}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl outline-none mt-1"
          >
            <option value="">Seleccione un tipo</option>
            {incidentTypes.map((type) => (
              <option key={type.id} value={type.id}>{type.name}</option>
            ))}
          </select>
        </div>

        {/* SEVERIDAD */}
        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">{t('incidents.form.severity')}</label>
          <div className="flex gap-2 mt-1">
            {severityLevels.map((level) => (
              <button
                key={level.key}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, severity: level.key }))}
                className={cn(
                  'flex-1 py-2 text-xs font-semibold rounded-lg border transition-all',
                  formData.severity === level.key ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-600 border-slate-200'
                )}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">{t('incidents.form.description')}</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 mt-1"
          />
        </div>
      </section>

      {/* SECCIÓN RESPONSABLES (Igual que antes pero con inputs name correctos) */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 flex items-center gap-2 pb-2 border-b border-slate-50">
          <User className="text-blue-600" size={20} />
          <h2 className="font-semibold text-slate-700">{t('incidents.form.responsibles')}</h2>
        </div>
        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">{t('incidents.form.supervisor')}</label>
          <input
            name="supervisor"
            type="text"
            value={formData.supervisor}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 mt-1"
          />
        </div>
      </section>

      <div className="flex items-center justify-end gap-4 pt-4">
        <button type="button" onClick={() => router.back()} className="px-6 py-2.5 font-semibold text-slate-600">
          {t('incidents.form.cancel')}
        </button>
        <button
          type="submit"
          disabled={loadingSubmit}
          className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 text-white rounded-xl font-semibold disabled:opacity-50"
        >
          {loadingSubmit ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          {t('incidents.form.save')}
        </button>
      </div>
    </form>
  )
}

export default NewIncidentForm