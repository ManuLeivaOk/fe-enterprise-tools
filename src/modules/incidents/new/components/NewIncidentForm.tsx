import { AlertCircle, Loader2, MapPin, Save, User } from 'lucide-react'
import { useLanguage } from '../../../../context/LanguageContext'
import { cn } from '../../../../lib/utils'
import { useRouter } from 'next/navigation'
import { Branch } from '../../../branches/hooks/useGetBranches'
import { Sector } from '../../../sectors/hooks/useGetSectors'

type NewIncidentFormProps = {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  handleChange: (
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => void
  formData: IncidentFormData
  loadingSubmit: boolean
  setFormData: React.Dispatch<React.SetStateAction<IncidentFormData>>
  branches: Branch[]
  sectors: Sector[]
}

type IncidentFormData = {
  branch: string
  sector: string
  occurredAt: string
  type: string
  severity: string
  description: string
  supervisor: string
}

const NewIncidentForm = ({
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
          <h2 className="font-semibold text-slate-700">
            {t('incidents.form.location_time')}
          </h2>
        </div>

        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700 ">
            {t('incidents.form.branch')}
          </label>
          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-slate-700 mt-1"
          >
            <option value="">{t('incidents.form.selectBranch')}</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.name}>
                {branch.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">
            {t('incidents.form.sector')}
          </label>
          <select
            name="sector"
            value={formData.sector}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-slate-700 mt-1"
          >
            <option value="">{t('incidents.form.selectSector')}</option>
            {sectors.map((sector) => (
              <option key={sector.id} value={sector.name}>
                {sector.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">
            {t('incidents.form.date')}
          </label>
          <input
            name="occurredAt"
            type="datetime-local"
            value={formData.occurredAt}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-slate-700 mt-1"
          />
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 flex items-center gap-2 pb-2 border-b border-slate-50">
          <AlertCircle className="text-blue-600" size={20} />
          <h2 className="font-semibold text-slate-700">
            {t('incidents.form.classification')}
          </h2>
        </div>

        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">
            {t('incidents.form.type')}
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-blue-700 font-medium mt-1"
          >
            <option value="safety">Seguridad e Higiene</option>
            <option value="security">Seguridad Patrimonial</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="ml-2text-sm font-medium text-slate-700">
            {t('incidents.form.severity')}
          </label>
          <div className="flex gap-2 mt-1">
            {severityLevels.map((level) => (
              <button
                key={level.key}
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, severity: level.key }))
                }
                className={cn(
                  'flex-1 py-2 text-xs font-semibold rounded-lg border transition-all',
                  formData.severity === level.key
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg scale-105'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50',
                )}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">
            {t('incidents.form.description')}
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            placeholder={t('incidents.form.description_placeholder')}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none resize-none focus:border-blue-300 text-slate-700 mt-1"
          />
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 flex items-center gap-2 pb-2 border-b border-slate-50">
          <User className="text-blue-600" size={20} />
          <h2 className="font-semibold text-slate-700">
            {t('incidents.form.responsibles')}
          </h2>
        </div>

        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">
            {t('incidents.form.supervisor')}
          </label>
          <input
            name="supervisor"
            type="text"
            value={formData.supervisor}
            onChange={handleChange}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 mt-1"
            placeholder="Nombre del supervisor de turno"
          />
        </div>

        <div className="space-y-2">
          <label className="ml-2 text-sm font-medium text-slate-700">
            {t('incidents.form.author')}
          </label>
          <input
            type="text"
            disabled
            value="Alex Rivera (Sistema)"
            className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-400 cursor-not-allowed mt-1"
          />
        </div>
      </section>

      <div className="flex items-center justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-all"
        >
          {t('incidents.form.cancel')}
        </button>
        <button
          type="submit"
          disabled={loadingSubmit}
          className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50"
        >
          {loadingSubmit ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Save size={20} />
          )}
          {t('incidents.form.save')}
        </button>
      </div>
    </form>
  )
}

export default NewIncidentForm
