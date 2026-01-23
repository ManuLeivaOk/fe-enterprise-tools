import { useState, useCallback } from 'react'
import { apiService, CustomApiError } from '../../../../lib/api.service'

interface CreateIncidentDTO {
  branchId: string
  sectorId: string
  occurredAt: string
  typeId: string
  severity: string
  description: string
  supervisor: string
}

interface IncidentResponse {
  id: string
  createdAt: string
}

export const useIncidentMutation = () => {
  const [loadingCreateIncident, setLoadingCreateIncident] = useState(false)
  const [errorCreateIncident, setErrorCreateIncident] =
    useState<CustomApiError | null>(null)
  const [dataCreateIncident, setDataCreateIncident] =
    useState<IncidentResponse | null>(null)

  const createIncident = useCallback(async (formData: CreateIncidentDTO) => {
    setLoadingCreateIncident(true)
    setErrorCreateIncident(null)

    try {
      const result = await apiService.post<IncidentResponse>(
        '/incidents',
        formData,
      )
      setDataCreateIncident(result)
      return result
    } catch (err) {
      const apiError = err as CustomApiError
      setErrorCreateIncident(apiError)
      throw apiError
    } finally {
      setLoadingCreateIncident(false)
    }
  }, [])

  return {
    createIncident,
    loadingCreateIncident,
    errorCreateIncident,
    dataCreateIncident,
  }
}
