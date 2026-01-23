import { useState, useEffect, useCallback } from 'react'
import { apiService, CustomApiError } from '../../../lib/api.service'

export interface Sector {
  id: string
  name: string
  branchId: string
  createdAt: string
  updatedAt: string
}

export interface Branch {
  id: string
  name: string
  address: string
  phone: string
  createdAt: string
  updatedAt: string
  sectors: Sector[]
}

export type BranchResponse = Branch[]

export const useGetBranches = () => {
  const [branches, setBranches] = useState<BranchResponse>([])
  const [loadingGetBranches, setLoadingGetBranches] = useState<boolean>(true)
  const [errorGetBranches, setErrorGetBranches] =
    useState<CustomApiError | null>(null)

  const fetchBranches = useCallback(async () => {
    setLoadingGetBranches(true)
    setErrorGetBranches(null)
    try {
      const data = await apiService.get<BranchResponse>('/branches')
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
