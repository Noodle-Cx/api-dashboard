import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
import { AuthService, AuthConfig } from './auth'
import { ApiError } from '../types/api'

export class ApiClient {
  private client: AxiosInstance
  private authService: AuthService

  constructor(config: AuthConfig) {
    this.authService = new AuthService(config)
    
    this.client = axios.create({
      baseURL: config.baseUrl,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    this.client.interceptors.request.use(async (config) => {
      const method = config.method?.toUpperCase() || 'GET'
      const url = `${this.client.defaults.baseURL}${config.url}`
      const body = config.data

      const authHeader = await this.authService.generateAuthHeader(method, url, body)
      config.headers = { ...config.headers, ...authHeader } as any

      return config
    })

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.data) {
          const apiError: ApiError = {
            detail: error.response.data.detail || 'Erro desconhecido',
            status_code: error.response.status
          }
          throw apiError
        }
        throw error
      }
    )
  }

  updateConfig(config: Partial<AuthConfig>) {
    this.authService.updateConfig(config)
    if (config.baseUrl) {
      this.client.defaults.baseURL = config.baseUrl
    }
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get(url, config)
    return response.data
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete(url, config)
    return response.data
  }
}
