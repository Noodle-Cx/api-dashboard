import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { useToast } from '../hooks/use-toast'
import { QrCode, Download, Copy, Loader2, Plus, Trash2 } from 'lucide-react'
import { CreateDynamicPixPaymentModel, DynamicPixPaymentModel, AdditionalPixData } from '../types/api'

export function QRCodes() {
  const { apiClient } = useApi()
  const { toast } = useToast()
  const [qrCodeResult, setQrCodeResult] = useState<DynamicPixPaymentModel | null>(null)
  const [additionalData, setAdditionalData] = useState<AdditionalPixData[]>([])
  const [formData, setFormData] = useState<Omit<CreateDynamicPixPaymentModel, 'additional_data'>>({
    receiver_conciliation_id: '',
    amount: 0,
    occurrence_type: 'payment',
    payer_document_number: '',
    payer_name: '',
    payer_person_type: 'individual',
    payer_request: '',
    pix_key: '',
    qr_code_type: 'dynamic'
  })

  const createQRCodeMutation = useMutation({
    mutationFn: async (data: CreateDynamicPixPaymentModel) => {
      if (!apiClient) throw new Error('API client not available')
      return apiClient.createPixQRCode(data)
    },
    onSuccess: (data) => {
      setQrCodeResult(data)
      toast({
        title: 'QR Code gerado',
        description: 'QR Code PIX criado com sucesso!',
        variant: 'default'
      })
    },
    onError: (error) => {
      console.error('QR Code creation error:', error)
      toast({
        title: 'Erro ao gerar QR Code',
        description: 'Erro ao criar QR Code PIX',
        variant: 'destructive'
      })
    }
  })

  const handleInputChange = (field: keyof typeof formData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addAdditionalData = () => {
    setAdditionalData(prev => [...prev, { key_name: '', value: '' }])
  }

  const removeAdditionalData = (index: number) => {
    setAdditionalData(prev => prev.filter((_, i) => i !== index))
  }

  const updateAdditionalData = (index: number, field: keyof AdditionalPixData, value: string) => {
    setAdditionalData(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.receiver_conciliation_id || !formData.amount || !formData.pix_key) {
      toast({
        title: 'Campos obrigatórios',
        description: 'Preencha todos os campos obrigatórios',
        variant: 'destructive'
      })
      return
    }

    const validAdditionalData = additionalData.filter(item => item.key_name && item.value)

    const requestData: CreateDynamicPixPaymentModel = {
      ...formData,
      additional_data: validAdditionalData
    }

    createQRCodeMutation.mutate(requestData)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: 'Copiado!',
      description: 'Texto copiado para a área de transferência',
      variant: 'default'
    })
  }

  const downloadQRCode = () => {
    if (!qrCodeResult) return

    const link = document.createElement('a')
    link.href = `data:image/png;base64,${qrCodeResult.base_64}`
    link.download = `qr-code-${qrCodeResult.qr_code_key}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Gerador de QR Codes PIX</h2>
        <p className="text-muted-foreground">
          Crie QR codes PIX dinâmicos para recebimento de pagamentos
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Criar QR Code PIX</CardTitle>
          <CardDescription>
            Preencha os dados para gerar um QR code PIX dinâmico
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="receiver_conciliation_id">ID de Conciliação *</Label>
                <Input
                  id="receiver_conciliation_id"
                  placeholder="ID do recebedor"
                  value={formData.receiver_conciliation_id}
                  onChange={(e) => handleInputChange('receiver_conciliation_id', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Valor *</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', parseFloat(e.target.value) || 0)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pix_key">Chave PIX *</Label>
                <Input
                  id="pix_key"
                  placeholder="Chave PIX do recebedor"
                  value={formData.pix_key}
                  onChange={(e) => handleInputChange('pix_key', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="occurrence_type">Tipo de Ocorrência</Label>
                <Select value={formData.occurrence_type} onValueChange={(value) => handleInputChange('occurrence_type', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payment">Pagamento</SelectItem>
                    <SelectItem value="transfer">Transferência</SelectItem>
                    <SelectItem value="deposit">Depósito</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="payer_document_number">CPF/CNPJ do Pagador</Label>
                <Input
                  id="payer_document_number"
                  placeholder="000.000.000-00"
                  value={formData.payer_document_number}
                  onChange={(e) => handleInputChange('payer_document_number', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="payer_name">Nome do Pagador</Label>
                <Input
                  id="payer_name"
                  placeholder="Nome completo"
                  value={formData.payer_name}
                  onChange={(e) => handleInputChange('payer_name', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="payer_person_type">Tipo de Pessoa</Label>
                <Select value={formData.payer_person_type} onValueChange={(value) => handleInputChange('payer_person_type', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Pessoa Física</SelectItem>
                    <SelectItem value="company">Pessoa Jurídica</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="qr_code_type">Tipo de QR Code</Label>
                <Select value={formData.qr_code_type} onValueChange={(value) => handleInputChange('qr_code_type', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dynamic">Dinâmico</SelectItem>
                    <SelectItem value="static">Estático</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payer_request">Mensagem/Solicitação</Label>
              <Input
                id="payer_request"
                placeholder="Mensagem opcional"
                value={formData.payer_request}
                onChange={(e) => handleInputChange('payer_request', e.target.value)}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Dados Adicionais</Label>
                <Button type="button" variant="outline" size="sm" onClick={addAdditionalData}>
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar
                </Button>
              </div>
              
              {additionalData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder="Nome da chave"
                    value={item.key_name}
                    onChange={(e) => updateAdditionalData(index, 'key_name', e.target.value)}
                  />
                  <Input
                    placeholder="Valor"
                    value={item.value}
                    onChange={(e) => updateAdditionalData(index, 'value', e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeAdditionalData(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <Button 
              type="submit" 
              disabled={createQRCodeMutation.isPending}
              className="w-full"
            >
              {createQRCodeMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando QR Code...
                </>
              ) : (
                <>
                  <QrCode className="mr-2 h-4 w-4" />
                  Gerar QR Code
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {qrCodeResult && (
        <Card>
          <CardHeader>
            <CardTitle>QR Code Gerado</CardTitle>
            <CardDescription>
              QR Code PIX criado com sucesso. Use as opções abaixo para copiar ou baixar.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-center">
                <img 
                  src={`data:image/png;base64,${qrCodeResult.base_64}`}
                  alt="QR Code PIX"
                  className="border rounded-lg"
                  style={{ maxWidth: '300px', maxHeight: '300px' }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Chave do QR Code</Label>
                  <div className="flex items-center space-x-2">
                    <Input value={qrCodeResult.qr_code_key} readOnly />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(qrCodeResult.qr_code_key)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Valor</Label>
                  <Input value={`R$ ${qrCodeResult.amount.toFixed(2)}`} readOnly />
                </div>

                <div className="space-y-2">
                  <Label>Chave PIX</Label>
                  <div className="flex items-center space-x-2">
                    <Input value={qrCodeResult.pix_key} readOnly />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(qrCodeResult.pix_key)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>ID de Conciliação</Label>
                  <Input value={qrCodeResult.receiver_conciliation_id} readOnly />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button onClick={downloadQRCode} className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Baixar QR Code
                </Button>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard(qrCodeResult.base_64)}
                  className="flex-1"
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar Base64
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
