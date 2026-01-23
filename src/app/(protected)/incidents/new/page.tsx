'use client'
import React, { useState } from 'react'
import { useLanguage } from '../../../../context/LanguageContext'
import { useRouter } from 'next/navigation'
import { Toast } from '../../../../components/common/Toast'
import { ModernLoader } from '../../../../components/common/Loader'
import { PagesTitle } from '../../../../components/common/PagesTitle'
import NewIncidentForm from '../../../../modules/incidents/new/components/NewIncidentForm'
import { useIncidentMutation } from '../../../../modules/incidents/new/hooks/useIncidentMutation'
import { useGetBranches } from '../../../../modules/branches/hooks/useGetBranches'
import { useGetIncidentTypes } from '../../../../modules/incidents/new/hooks/useGetTypesOfIncidents'

export default function NewIncidentPage() {
  const { t } = useLanguage()
  const router = useRouter()

  const { createIncident, loadingCreateIncident, errorCreateIncident } = useIncidentMutation()
  const { branches, loadingGetBranches } = useGetBranches()
  const { incidentTypes, loadingGetTypes } = useGetIncidentTypes()

  const [toastConfig, setToastConfig] = useState<{message: string, type: 'success' | 'error' | 'warn' | 'info'} | null>(null)

  const [formData, setFormData] = useState({
    title: '',
    branchId: '',      
    sectorId: '',      
    typeId: '',        
    occurredAt: '',
    severity: 'medium',
    description: '',
    supervisor: '',
  })

  const selectedBranchData = branches?.find((b) => String(b.id) === String(formData.branchId));
  const sectors = selectedBranchData ? selectedBranchData.sectors : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'branchId' ? { sectorId: '' } : {})
    }))
  }

  const validate = () => {
    if (!formData.branchId || !formData.sectorId || !formData.typeId || !formData.occurredAt) {
      setToastConfig({ message: 'Por favor, completa todos los campos obligatorios.', type: 'warn' })
      return false
    }
    if (formData.description.length < 10) {
      setToastConfig({ message: 'La descripción es muy corta.', type: 'warn' })
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    
    try {
      const payload = {
        ...formData,
        title: formData.title || `Incidente - ${new Date().toLocaleDateString()}`,
        occurredAt: new Date(formData.occurredAt).toISOString(),
        userId: "97816086-4f40-4965-985a-06488390e118" 
      };

      await createIncident(payload)
      setToastConfig({ message: '¡Incidente reportado!', type: 'success' })
      setTimeout(() => router.push('/dashboard/incidents'), 3000)
    } catch (err) {
      console.error('Error capturado:', err);

      const errorMessage = err instanceof Error ? err.message : 'Error al reportar';
      
      setToastConfig({ 
        message: errorCreateIncident?.message || errorMessage, 
        type: 'error' 
      });
    }
  }

  if (loadingGetBranches || loadingGetTypes) return <ModernLoader />

  return (
    <div className="max-w-6xl space-y-8 pb-20">
      {toastConfig && (
        <Toast message={toastConfig.message} type={toastConfig.type} onClose={() => setToastConfig(null)} />
      )}
      <PagesTitle title={t('incidents.new.title')} subtitle={t('incidents.new.subtitle')} />
      <NewIncidentForm
        branches={branches}
        sectors={sectors}
        incidentTypes={incidentTypes}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        formData={formData}
        loadingSubmit={loadingCreateIncident}
        setFormData={setFormData}
      />
    </div>
  )
}
