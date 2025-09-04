import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
import { AuthService, AuthConfig } from './auth'
import { 
  ApiError, 
  ContactModel, 
  Split, 
  SplitPayment,
  CreateSplitRequest, 
  PaySplitRequest, 
  CreateContactRequest, 
  UpdateContactRequest, 
  NFValidationResponse,
  ValidateBankAccountRequest,
  AccountValidationResponse,
  CreateDynamicPixPaymentModel,
  DynamicPixPaymentModel,
  FinancialInstitution
} from '../types/api'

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

  async getContacts(): Promise<ContactModel[]> {
    return this.get<ContactModel[]>('/contacts')
  }

  async createContact(data: CreateContactRequest): Promise<ContactModel> {
    return this.post<ContactModel>('/contacts', data)
  }

  async updateContact(data: UpdateContactRequest): Promise<ContactModel> {
    return this.put<ContactModel>('/contacts', data)
  }

  async deleteContact(contactId: string): Promise<void> {
    return this.delete<void>(`/contacts/${contactId}`)
  }

  async getSplits(): Promise<Split[]> {
    return this.get<Split[]>('/splits')
  }

  async createSplit(data: CreateSplitRequest): Promise<Split> {
    return this.post<Split>('/splits', data)
  }

  async paySplit(data: PaySplitRequest): Promise<void> {
    return this.post<void>('/splits/pay', data)
  }

  async getSplitPayments(splitId: string): Promise<SplitPayment[]> {
    return this.get<SplitPayment[]>(`/split/${splitId}/payments`)
  }

  async setPaymentWithhold(paymentId: string, withhold: boolean): Promise<SplitPayment> {
    return this.post<SplitPayment>(`/split/payments/${paymentId}/withhold`, { withhold })
  }

  async setPaymentAsPaid(paymentId: string): Promise<SplitPayment> {
    return this.post<SplitPayment>(`/split/payments/${paymentId}/paid`)
  }

  async setPaymentAsPending(paymentId: string): Promise<SplitPayment> {
    return this.post<SplitPayment>(`/split/payments/${paymentId}/pending`)
  }

  async downloadReceipt(splitId: string): Promise<Blob> {
    const response = await this.client.get(`/splits/${splitId}/receipt`, {
      responseType: 'blob'
    })
    return response.data
  }

  async validateNF(data: FormData): Promise<NFValidationResponse> {
    const response = await this.client.post('/validate/nf', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  }

  async validateBankAccount(data: ValidateBankAccountRequest): Promise<AccountValidationResponse> {
    const response = await this.client.post('/validate/account', data)
    return response.data
  }

  async createPixQRCode(data: CreateDynamicPixPaymentModel): Promise<DynamicPixPaymentModel> {
    const response = await this.client.post('/pix/create_pix_qrcode', data)
    return response.data
  }

  async getFinancialInstitutions(name?: string): Promise<FinancialInstitution[]> {
    const params = name ? { name } : {}
    const response = await this.client.get('/pix/financial_institutions', { params })
    return response.data
  }
}
