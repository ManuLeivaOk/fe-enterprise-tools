'use client'
import React, { useEffect, useState } from 'react'
import { useLanguage } from '../../../../context/LanguageContext'
import { useRouter } from 'next/navigation'
import { Toast } from '../../../../components/common/Toast'
import { ModernLoader } from '../../../../components/common/Loader'
import { PagesTitle } from '../../../../components/common/PagesTitle'
import NewIncidentForm from '../../../../modules/incidents/new/components/NewIncidentForm'
import { useIncidentMutation } from '../../../../modules/incidents/new/hooks/useIncidentMutation'
import { useGetBranches } from '../../../../modules/branches/hooks/useGetBranches'
import { useGetSectors } from '../../../../modules/sectors/hooks/useGetSectors'

export default function NewIncidentPage() {
  const { t } = useLanguage()
  const router = useRouter()

  const { createIncident, loadingCreateIncident, errorCreateIncident } =
    useIncidentMutation()
  const { branches, loadingGetBranches, errorGetBranches } = useGetBranches()
  const { sectors, loadingGetSectors, errorGetSectors } = useGetSectors()

  const [toastConfig, setToastConfig] = useState<{
    message: string
    type: 'success' | 'error' | 'warn' | 'info'
  } | null>(null)

  const [formData, setFormData] = useState({
    branch: '',
    sector: '',
    occurredAt: '',
    type: 'safety',
    severity: 'medium',
    description: '',
    supervisor: '',
  })

  useEffect(() => {
    if (errorGetBranches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToastConfig({
        message: `Error sucursales: ${errorGetBranches.message}`,
        type: 'error',
      })
    }
  }, [errorGetBranches])

  useEffect(() => {
    if (errorGetSectors) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToastConfig({
        message: `Error sectores: ${errorGetSectors.message}`,
        type: 'error',
      })
    }
  }, [errorGetSectors])

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    if (!formData.branch || !formData.sector || !formData.occurredAt) {
      setToastConfig({
        message: 'Por favor, completa la ubicación y fecha.',
        type: 'warn',
      })
      return false
    }
    if (formData.description.length < 10) {
      setToastConfig({
        message: 'La descripción es muy corta (mínimo 10 caracteres).',
        type: 'warn',
      })
      return false
    }
    if (!formData.supervisor) {
      setToastConfig({
        message: 'Debes asignar un supervisor responsable.',
        type: 'warn',
      })
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    try {
      await createIncident(formData)
      setToastConfig({ message: '¡Incidente reportado!', type: 'success' })
      setTimeout(() => router.push('/dashboard/incidents'), 3000)
    } catch (err) {
      console.log('error al generar incidente', err)
      setToastConfig({
        message:
          errorCreateIncident?.message || 'Error al reportar el incidente',
        type: 'error',
      })
    }
  }

  if (loadingGetBranches || loadingGetSectors) {
    return <ModernLoader />
  }

  return (
    <div className="max-w-6xl space-y-8 animate-in fade-in duration-500 pb-20">
      {toastConfig && (
        <Toast
          message={toastConfig.message}
          type={toastConfig.type}
          onClose={() => setToastConfig(null)}
        />
      )}

      <PagesTitle
        title={t('incidents.new.title')}
        subtitle={t('incidents.new.subtitle')}
      />

      <NewIncidentForm
        branches={branches}
        sectors={sectors}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        formData={formData}
        loadingSubmit={loadingCreateIncident}
        setFormData={setFormData}
      />
    </div>
  )
}
