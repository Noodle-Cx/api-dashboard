export interface ContactModel {
  id?: string
  tax_id: string
  tax_id_manager?: string
  name: string
  email: string
  has_bank_account?: boolean
  accounts?: ContactAccountModel[]
}

export interface CreateContactRequest {
  tax_id?: string
  name: string
  email?: string
}

export interface UpdateEmailRequest {
  contact_id?: string
  tax_id?: string
  email: string
}

export interface ContactAccountModel {
  id?: string
  contact_id?: string
  bank_code: string
  bank_name?: string
  agency: string
  account: string
  account_type: 'checking' | 'savings'
  account_digit?: string
  pix_key?: string
  pix_key_type?: 'cpf' | 'cnpj' | 'email' | 'phone' | 'random'
}

export interface ContactAccountExternalRequest {
  contact_id?: string
  tax_id?: string
  bank_code: string
  agency: string
  account: string
  account_type: 'checking' | 'savings'
  account_digit?: string
  pix_key?: string
  pix_key_type?: 'cpf' | 'cnpj' | 'email' | 'phone' | 'random'
}

export interface AccountIdRequest {
  account_id: string
  contact_id?: string
  tax_id?: string
}

export interface SplitReportRequest {
  taxId: string
  paymentBatchName?: string
  reportId?: string
  amount: number
  currency?: string
  ownerAmount?: number
  dateStart: string
  dateEnd: string
  payments: SplitReportPaymentRequest[]
}

export interface SplitReportPaymentRequest {
  taxId: string
  name: string
  email: string
  amount: number
  percentage: number
  products?: SplitReportProductRequest[]
  platforms?: SplitReportPlatformRequest[]
}

export interface SplitReportProductRequest {
  upc: string
  name: string
  tracks: SplitReportTrackRequest[]
}

export interface SplitReportTrackRequest {
  isrc: string
  name: string
  plays: number
  period?: string
  revenue: number
  percentage: number
  finalAmount: number
}

export interface SplitReportPlatformRequest {
  name: string
  plays: number
  period?: string
  revenue: number
  finalAmount: number
}

export interface Split {
  id?: string
  tax_id?: string
  payment_batch_name?: string
  report_id?: string
  amount?: number
  currency?: string
  owner_amount?: number
  date_start?: string
  date_end?: string
  status?: StatusSplitEnum
  created_at?: string
  updated_at?: string
  payments?: SplitPayment[]
}

export interface SplitPayment {
  id?: string
  split_id?: string
  tax_id?: string
  name?: string
  email?: string
  amount?: number
  percentage?: number
  status?: string
  created_at?: string
  updated_at?: string
}

export type StatusSplitEnum = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'

export interface BankModel {
  code: string
  name: string
}

export interface BankListResponse {
  banks: BankModel[]
  total: number
  page: number
  per_page: number
}

export interface ApiError {
  detail: string
  status_code: number
}

export interface Environment {
  name: string
  baseUrl: string
}

export const ENVIRONMENTS: Environment[] = [
  {
    name: 'Homologação',
    baseUrl: 'https://homolog.api.noodle.cx/external'
  },
  {
    name: 'Produção',
    baseUrl: 'https://production.api.noodle.cx/external'
  }
]
