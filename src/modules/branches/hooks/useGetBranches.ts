import { useState, useEffect, useCallback } from 'react'
import { apiService, CustomApiError } from '../../../lib/api.service'

export interface Branch {
  id: string
  name: string
  address?: string
  phone?: string
}

export const useGetBranches = () => {
  const [branches, setBranches] = useState<Branch[]>([])
  const [loadingGetBranches, setLoadingGetBranches] = useState<boolean>(true)
  const [errorGetBranches, setErrorGetBranches] =
    useState<CustomApiError | null>(null)

  const fetchBranches = useCallback(async () => {
    setLoadingGetBranches(true)
    setErrorGetBranches(null)
    try {
      const data = await apiService.get<Branch[]>('/branches')
      setBranches(data)
    } catch (err) {
      setErrorGetBranches(err as CustomApiError)
    } finally {
      setLoadingGetBranches(false)
    }
  }, [])

  useEffect(() => {
    fetchBranches()
  }, [fetchBranches])

  return {
    branches,
    loadingGetBranches,
    errorGetBranches,
    refetch: fetchBranches,
  }
}
