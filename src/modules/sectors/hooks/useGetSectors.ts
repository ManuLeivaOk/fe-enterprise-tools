import { useState, useEffect, useCallback } from 'react'
import { apiService, CustomApiError } from '../../../lib/api.service'

export interface Sector {
  id: string
  name: string
}

export const useGetSectors = () => {
  const [sectors, setSectors] = useState<Sector[]>([])
  const [loadingGetSectors, setLoadingGetSectors] = useState<boolean>(true)
  const [errorGetSectors, setErrorGetSectors] = useState<CustomApiError | null>(
    null,
  )

  const fetchSectors = useCallback(async () => {
    setLoadingGetSectors(true)
    setErrorGetSectors(null)
    try {
      const data = await apiService.get<Sector[]>('/sectors')
      setSectors(data)
    } catch (err) {
      setErrorGetSectors(err as CustomApiError)
    } finally {
      setLoadingGetSectors(false)
    }
  }, [])

  useEffect(() => {
    fetchSectors()
  }, [fetchSectors])

  return {
    sectors,
    loadingGetSectors,
    errorGetSectors,
    refetch: fetchSectors,
  }
}
