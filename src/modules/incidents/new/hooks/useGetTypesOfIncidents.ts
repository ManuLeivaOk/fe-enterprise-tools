import { useState, useEffect, useCallback } from 'react'
import { apiService, CustomApiError } from '../../../../lib/api.service'

export interface IncidentType {
  id: string
  name: string
  category: string | null
  description: string | null
  createdAt: string
  updatedAt: string
}

export type IncidentTypeResponse = IncidentType[]

export const useGetIncidentTypes = () => {
  const [incidentTypes, setIncidentTypes] = useState<IncidentTypeResponse>([])
  const [loadingGetTypes, setLoadingGetTypes] = useState<boolean>(true)
  const [errorGetTypes, setErrorGetTypes] = useState<CustomApiError | null>(null)

  const fetchIncidentTypes = useCallback(async () => {
    setLoadingGetTypes(true)
    setErrorGetTypes(null)
    try {
      const data = await apiService.get<IncidentTypeResponse>('/incidents/types')
      setIncidentTypes(data)
    } catch (err) {
      setErrorGetTypes(err as CustomApiError)
    } finally {
      setLoadingGetTypes(false)
    }
  }, [])

  useEffect(() => {
    fetchIncidentTypes()
  }, [fetchIncidentTypes])

  return {
    incidentTypes,
    loadingGetTypes,
    errorGetTypes,
    refetch: fetchIncidentTypes,
  }
}