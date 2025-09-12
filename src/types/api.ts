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

export type StatusSplitEnum = 'PENDING' | 'DONE' | 'ERROR' | 'EXCLUDED' | 'PROCESSING' | 'CLOSED'

export type StatusSplitPaymentEnum = 'PENDING' | 'PAID' | 'WITHHOLD' | 'ERROR' | 'REVERSAL'

export interface SplitBankAccount {
  name?: string
  bankCode?: string
  pspId?: string
  agency?: string
  account?: string
  accountType?: string
  pixKeyType?: string
  pixDescription?: string
  pixKey?: string
  transferType?: string
}

export interface SplitReportProductTrack {
  isrc?: string
  name?: string
  plays?: number
  period?: string
  revenue?: number
  percentage?: number
  finalAmount?: number
}

export interface SplitReportProduct {
  id?: string
  ownerTaxId?: string
  reportId?: string
  upc?: string
  productName?: string
  tracks?: SplitReportProductTrack[]
}

export interface SplitReportPlatform {
  id?: string
  ownerTaxId?: string
  reportId?: string
  name?: string
  plays?: number
  period?: string
  revenue?: number
  finalAmount?: number
}

export interface SplitReportPaymentDetailsData {
  period?: string
  platform?: string
  plays?: number
  revenue?: number
}

export interface SplitReportPaymentDetails {
  id?: string
  paymentId?: string
  upc?: string
  productName?: string
  data?: SplitReportPaymentDetailsData
}

export interface Split {
  id?: string
  _id?: string
  paymentBatchName?: string
  splitDate?: string
  fee?: number
  feeAmount?: number
  feePaid?: boolean
  taxId?: string
  batchId?: string
  reportId?: string
  bubbleId?: string
  status?: StatusSplitEnum
  logo?: string
  origin?: string
  currency?: string
  exchangeOrderId?: string
  pixQrCodeId?: string
  pixQrCodePayload?: string
  exchangeRate?: number
  showExchangeData?: boolean
  date?: string
  pendingPayments?: number
  withholdPayments?: number
  donePayments?: number
  pendingAmount?: number
  withholdAmount?: number
  irAmount?: number
  paidAmount?: number
  totalAmount?: number
  payments?: SplitPayment[]
}

export interface SplitPayment {
  id?: string
  _id?: string
  splitId?: string
  splitBatch?: string
  splitDate?: string
  reportId?: string
  anticipationId?: string
  ownerTaxId?: string
  origin?: string
  taxId?: string
  name?: string
  artistName?: string
  email?: string
  amount?: number
  originalAmount?: number
  finalAmount?: number
  originalFinalAmount?: number
  irPercent?: number
  irAmount?: number
  currency?: string
  originalCurrency?: string
  exchangeRate?: number
  finalExchangeRate?: number
  showExchangeData?: boolean
  status?: StatusSplitPaymentEnum
  paidManually?: boolean
  paymentDate?: string
  attemptDate?: string
  transactionId?: string
  errorReason?: string
  bubblePaymentId?: string
  advance?: boolean
  parentId?: string
  parentName?: string
  originalTaxId?: string
  originalName?: string
  bankAccount?: SplitBankAccount
  products?: SplitReportProduct[]
  platforms?: SplitReportPlatform[]
  details?: SplitReportPaymentDetails[]
  createdAt?: string
  updatedAt?: string
}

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


export interface SetWithholdRequest {
  withhold: boolean
}

export interface UpdateContactRequest {
  contact_id?: string
  tax_id?: string
  name?: string
  email?: string
}

export interface NFValidationRequest {
  file: File
  total_amount?: string
  supplier_name?: string
  supplier_tax_id?: string
  supplier_address?: string
  invoice_id?: string
  invoice_date?: string
  due_date?: string
  receiver_name?: string
  receiver_email?: string
  receiver_tax_id?: string
}

export interface NFValidationFieldResponse {
  valid: boolean
  field_name: string
  request_value: string
  extracted_value: string
  confidence_score: number
  message?: string
}

export interface NFValidationResponse {
  valid: boolean
  fields: NFValidationFieldResponse[]
}

export interface ValidateBankAccountRequest {
  name?: string
  bankCode?: string
  pspId?: string
  agency?: string
  account?: string
  accountType?: string
  pixKeyType?: string
  pixDescription?: string
  pixKey?: string
  taxId?: string
  validateOwnership?: boolean
}

export interface AccountValidationResponse {
  valid: boolean
  message: string
}

export interface AdditionalPixData {
  key_name: string
  value: string
}

export interface CreateDynamicPixPaymentModel {
  receiver_conciliation_id: string
  amount: number
  occurrence_type: string
  payer_document_number: string
  payer_name: string
  payer_person_type: string
  payer_request: string
  pix_key: string
  qr_code_type: string
  additional_data: AdditionalPixData[]
}

export interface DynamicPixPaymentModel {
  amount: number
  receiver_conciliation_id: string
  pix_key: string
  qr_code_key: string
  base_64: string
  image: string
}

export interface FinancialInstitution {
  compe_number?: string
  created_at: string
  is_active: boolean
  is_compe_participant: boolean
  ispb_number?: string
  name: string
  short_name?: string
  updated_at: string
}

export interface WebhookConfig {
  id?: string
  webhook_url: string
  active: boolean
  created_at?: string
}

export interface CreateWebhookRequest {
  webhook_url: string
}

export interface UpdateWebhookRequest {
  webhook_url?: string
  active?: boolean
}

export interface WebhookResponse {
  id: string
  webhook_url: string
  active: boolean
  created_at: string
}

export interface WebhooksListResponse {
  webhooks: WebhookResponse[]
  total: number
}
