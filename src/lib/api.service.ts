import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios'

export interface ApiBackendError {
  message: string
  code?: string
  details?: Record<string, unknown>
}

export interface CustomApiError {
  message: string
  status?: number
  code: string
  isNetworkError: boolean
}

class ApiService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/',
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    })

    this.initializeInterceptors()
  }

  private initializeInterceptors() {
    this.api.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token =
          typeof window !== 'undefined'
            ? localStorage.getItem('access_token')
            : null
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error: AxiosError) => Promise.reject(this.normalizeError(error)),
    )

    this.api.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError<ApiBackendError>) => {
        return Promise.reject(this.normalizeError(error))
      },
    )
  }

  private normalizeError(error: AxiosError<ApiBackendError>): CustomApiError {
    if (error.response) {
      return {
        message:
          error.response.data?.message || 'Ocurrió un error en el servidor',
        status: error.response.status,
        code: error.response.data?.code || 'SERVER_ERROR',
        isNetworkError: false,
      }
    }

    return {
      message: 'No se pudo conectar con el servidor. Revisá tu conexión.',
      status: undefined,
      code: 'NETWORK_ERROR',
      isNetworkError: true,
    }
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.get<T>(url, config)
    return response.data
  }

  public async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await this.api.post<T>(url, data, config)
    return response.data
  }

  public async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await this.api.put<T>(url, data, config)
    return response.data
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.delete<T>(url, config)
    return response.data
  }
}

export const apiService = new ApiService()
