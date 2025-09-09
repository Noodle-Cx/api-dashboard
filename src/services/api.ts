import axios, {AxiosInstance, AxiosRequestConfig} from 'axios'
import {AuthService, AuthConfig} from './auth'
import {
    ApiError,
    ContactModel,
    Split,
    SplitPayment,
    CreateSplitRequest,
    CreateContactRequest,
    UpdateContactRequest,
    UpdateEmailRequest,
    NFValidationResponse,
    ValidateBankAccountRequest,
    AccountValidationResponse,
    CreateDynamicPixPaymentModel,
    DynamicPixPaymentModel,
    FinancialInstitution,
    WebhookResponse,
    WebhooksListResponse,
    CreateWebhookRequest,
    UpdateWebhookRequest,
    ContactAccountModel,
    ContactAccountExternalRequest,
    AccountIdRequest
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

            let bodyForAuth: any;

            if (config.data instanceof FormData) {
                const jsonDataString = config.data.get('data');
                if (typeof jsonDataString === 'string') {
                    bodyForAuth = JSON.parse(jsonDataString);
                } else {
                    bodyForAuth = {};
                }
                if (config.headers && config.headers['Content-Type']) {
                    delete config.headers['Content-Type'];
                }
            } else {
                bodyForAuth = config.data;
            }

            if (method === 'GET') {
                bodyForAuth = config.params
            }

            const authHeader = await this.authService.generateAuthHeader(method, url, bodyForAuth)
            config.headers = {...config.headers, ...authHeader} as any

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

    private async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.get(url, config)
        return response.data
    }

    private async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.post(url, data, config)
        return response.data
    }

    private async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.put(url, data, config)
        return response.data
    }

    private async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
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

    async updateContactEmail(data: UpdateEmailRequest): Promise<ContactModel> {
        return this.put<ContactModel>('/contacts/email', data)
    }

    async getSplits(): Promise<Split[]> {
        return this.get<Split[]>('/split')
    }

    async createSplit(data: CreateSplitRequest): Promise<Split> {
        return this.post<Split>('/split', data)
    }

    async getSplitPayments(splitId: string, paymentStatus?: string): Promise<SplitPayment[]> {
        const params: Record<string, string> = {}
        if (paymentStatus && paymentStatus !== 'all') {
            params.payment_status = paymentStatus.toUpperCase()
        }
        return this.get<SplitPayment[]>(`/split/${splitId}/payments`, { params })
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

    async paySplit(splitId: string): Promise<void> {
        return this.post<void>(`/split/${splitId}/pay`)
    }

    async downloadReceipt(splitId: string): Promise<Blob> {
        const response = await this.client.get(`/split/${splitId}/receipt`, {
            responseType: 'blob'
        })
        return response.data
    }

    async downloadPaymentReceipt(paymentId: string): Promise<Blob> {
        const response = await this.client.get(`/split/payments/${paymentId}/receipt`, {
            responseType: 'blob'
        })
        return response.data
    }

    async validateNF(data: FormData): Promise<NFValidationResponse> {
        const response = await this.client.post('/validate/nf', data)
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

    async getFinancialInstitutions(): Promise<FinancialInstitution[]> {
        const response = await this.client.get('/pix/financial_institutions?page=1&page_size=1000')
        return response.data.data
    }

    async getWebhooks(): Promise<WebhookResponse[]> {
        const response = await this.get<WebhooksListResponse>('/webhooks')
        return response.webhooks
    }

    async createWebhook(data: CreateWebhookRequest): Promise<WebhookResponse> {
        return this.post<WebhookResponse>('/webhooks', data)
    }

    async updateWebhook(webhookId: string, data: UpdateWebhookRequest): Promise<WebhookResponse> {
        return this.put<WebhookResponse>(`/webhooks/${webhookId}`, data)
    }

    async deleteWebhook(webhookId: string): Promise<void> {
        return this.delete<void>(`/webhooks/${webhookId}`)
    }

    async listContactAccounts(params: { contact_id?: string; tax_id?: string }): Promise<ContactAccountModel[]> {
        return this.get<ContactAccountModel[]>('/contacts/accounts', { params })
    }

    async createContactAccount(data: ContactAccountExternalRequest): Promise<ContactAccountModel> {
        return this.post<ContactAccountModel>('/contacts/accounts', data)
    }

    async deleteContactAccount(data: AccountIdRequest): Promise<void> {
        return this.delete<void>('/contacts/accounts', { data })
    }

    async getFavoriteContactAccount(params: { contact_id?: string; tax_id?: string }): Promise<ContactAccountModel> {
        return this.get<ContactAccountModel>('/contacts/accounts_favorite', { params })
    }

    async setFavoriteContactAccount(data: AccountIdRequest): Promise<ContactAccountModel> {
        return this.post<ContactAccountModel>('/contacts/accounts_favorite', data)
    }
}
