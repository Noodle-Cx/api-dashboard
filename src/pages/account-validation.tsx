import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { Checkbox } from '../components/ui/checkbox'
import { Badge } from '../components/ui/badge'
import { useToast } from '../hooks/use-toast'
import { CreditCard, CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { ValidateBankAccountRequest, AccountValidationResponse } from '../types/api'

export function AccountValidation() {
  const { apiClient } = useApi()
  const { toast } = useToast()
  const [validationResult, setValidationResult] = useState<AccountValidationResponse | null>(null)
  const [formData, setFormData] = useState<ValidateBankAccountRequest>({
    name: '',
    bankCode: '',
    pspId: '',
    agency: '',
    account: '',
    accountType: '',
    pixKeyType: '',
    pixDescription: '',
    pixKey: '',
    taxId: '',
    validateOwnership: true
  })

  const validateAccountMutation = useMutation({
    mutationFn: async (data: ValidateBankAccountRequest) => {
      if (!apiClient) throw new Error('API client not available')
      return apiClient.validateBankAccount(data)
    },
    onSuccess: (data) => {
      setValidationResult(data)
      toast({
        title: 'Validação concluída',
        description: data.valid ? 'Conta válida!' : 'Problemas encontrados na validação',
        variant: data.valid ? 'default' : 'destructive'
      })
    },
    onError: (error) => {
      console.error('Validation error:', error)
      toast({
        title: 'Erro na validação',
        description: 'Erro ao validar conta bancária',
        variant: 'destructive'
      })
    }
  })

  const handleInputChange = (field: keyof ValidateBankAccountRequest, value: string | boolean) => {
    setFormData((prev: ValidateBankAccountRequest) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.pixKey && !formData.account) {
      toast({
        title: 'Dados obrigatórios',
        description: 'Informe pelo menos uma chave PIX ou dados da conta bancária',
        variant: 'destructive'
      })
      return
    }

    if (formData.pixKey && !formData.pixKeyType) {
      toast({
        title: 'Tipo de chave PIX obrigatório',
        description: 'Selecione o tipo da chave PIX',
        variant: 'destructive'
      })
      return
    }

    if (formData.validateOwnership && !formData.taxId) {
      toast({
        title: 'CPF/CNPJ obrigatório',
        description: 'CPF/CNPJ é obrigatório para validar a propriedade da conta',
        variant: 'destructive'
      })
      return
    }

    const cleanData = Object.fromEntries(
      Object.entries(formData).filter(([_, value]) => value !== '' && value !== null)
    ) as ValidateBankAccountRequest

    validateAccountMutation.mutate(cleanData)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Validação de Conta Bancária</h2>
        <p className="text-muted-foreground">
          Valide contas bancárias e chaves PIX através de transferência de 1 centavo
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados para Validação</CardTitle>
          <CardDescription>
            Preencha os dados da conta bancária ou chave PIX para validação
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="validateOwnership"
                  checked={formData.validateOwnership}
                  onCheckedChange={(checked) => handleInputChange('validateOwnership', checked as boolean)}
                />
                <Label htmlFor="validateOwnership">Validar propriedade da conta</Label>
              </div>

              {formData.validateOwnership && (
                <div className="space-y-2">
                  <Label htmlFor="taxId">CPF/CNPJ do Titular *</Label>
                  <Input
                    id="taxId"
                    placeholder="000.000.000-00 ou 00.000.000/0000-00"
                    value={formData.taxId}
                    onChange={(e) => handleInputChange('taxId', e.target.value)}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Nome do Titular</Label>
                <Input
                  id="name"
                  placeholder="Nome completo"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="text-lg font-medium mb-4">Chave PIX</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pixKey">Chave PIX</Label>
                  <Input
                    id="pixKey"
                    placeholder="Chave PIX"
                    value={formData.pixKey}
                    onChange={(e) => handleInputChange('pixKey', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pixKeyType">Tipo da Chave PIX</Label>
                  <Select value={formData.pixKeyType} onValueChange={(value) => handleInputChange('pixKeyType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cpf">CPF</SelectItem>
                      <SelectItem value="cnpj">CNPJ</SelectItem>
                      <SelectItem value="email">E-mail</SelectItem>
                      <SelectItem value="phone_number">Telefone</SelectItem>
                      <SelectItem value="random_key">Chave Aleatória</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="pixDescription">Descrição da Chave PIX</Label>
                  <Input
                    id="pixDescription"
                    placeholder="Descrição opcional"
                    value={formData.pixDescription}
                    onChange={(e) => handleInputChange('pixDescription', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="text-lg font-medium mb-4">Dados Bancários</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bankCode">Código do Banco</Label>
                  <Input
                    id="bankCode"
                    placeholder="Ex: 001"
                    value={formData.bankCode}
                    onChange={(e) => handleInputChange('bankCode', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pspId">PSP ID</Label>
                  <Input
                    id="pspId"
                    placeholder="ID do PSP"
                    value={formData.pspId}
                    onChange={(e) => handleInputChange('pspId', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="agency">Agência</Label>
                  <Input
                    id="agency"
                    placeholder="0000"
                    value={formData.agency}
                    onChange={(e) => handleInputChange('agency', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="account">Conta</Label>
                  <Input
                    id="account"
                    placeholder="00000-0"
                    value={formData.account}
                    onChange={(e) => handleInputChange('account', e.target.value)}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="accountType">Tipo da Conta</Label>
                  <Select value={formData.accountType} onValueChange={(value) => handleInputChange('accountType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checking_account">Conta Corrente</SelectItem>
                      <SelectItem value="saving_account">Conta Poupança</SelectItem>
                      <SelectItem value="payment_account">Conta de Pagamento</SelectItem>
                      <SelectItem value="salary_account">Conta Salário</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={validateAccountMutation.isPending}
              className="w-full"
            >
              {validateAccountMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Validando...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Validar Conta
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {validationResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {validationResult.valid ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <span>Resultado da Validação</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Badge variant={validationResult.valid ? 'default' : 'destructive'}>
                  {validationResult.valid ? 'Conta Válida' : 'Conta Inválida'}
                </Badge>
              </div>
              <p className="text-muted-foreground">{validationResult.message}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
