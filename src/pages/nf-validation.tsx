import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Badge } from '../components/ui/badge'
import { Checkbox } from '../components/ui/checkbox'
import { useToast } from '../hooks/use-toast'
import { Upload, FileText, CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { NFValidationResponse } from '../types/api'

export function NFValidation() {
  const { apiClient } = useApi()
  const { toast } = useToast()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [validationResult, setValidationResult] = useState<NFValidationResponse | null>(null)
  const [formData, setFormData] = useState({
    total_amount: '',
    supplier_name: '',
    supplier_tax_id: '',
    supplier_address: '',
    invoice_id: '',
    invoice_date: '',
    due_date: '',
    receiver_name: '',
    receiver_email: '',
    receiver_tax_id: ''
  })

  const [includeFields, setIncludeFields] = useState<Record<string, boolean>>({
    total_amount: false,
    supplier_name: false,
    supplier_tax_id: false,
    supplier_address: false,
    invoice_id: false,
    invoice_date: false,
    due_date: false,
    receiver_name: false,
    receiver_email: false,
    receiver_tax_id: false,
  })

  const setAll = (value: boolean) =>
    setIncludeFields(Object.fromEntries(Object.keys(includeFields).map(k => [k, value])) as Record<string, boolean>)

  const validateNFMutation = useMutation({
    mutationFn: async (data: FormData) => {
      if (!apiClient) throw new Error('API client not available')
      return apiClient.validateNF(data)
    },
    onSuccess: (data) => {
      setValidationResult(data)
      toast({
        title: 'Validação concluída',
        description: data.valid ? 'Nota fiscal válida!' : 'Problemas encontrados na validação',
        variant: data.valid ? 'default' : 'destructive'
      })
    },
    onError: (error) => {
      console.error('Validation error:', error)
      toast({
        title: 'Erro na validação',
        description: 'Erro ao validar nota fiscal',
        variant: 'destructive'
      })
    }
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
      setValidationResult(null)
    } else {
      toast({
        title: 'Arquivo inválido',
        description: 'Selecione apenas arquivos PDF',
        variant: 'destructive'
      })
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      toast({
        title: 'Arquivo obrigatório',
        description: 'Selecione um arquivo PDF da nota fiscal',
        variant: 'destructive'
      });
      return;
    }

    const data = new FormData();

    data.append('file', selectedFile);

    const nfData = Object.entries(formData).reduce((acc, [key, value]) => {
      if (includeFields[key] && value !== '' && value !== null && value !== undefined) {
        acc[key] = value as string;
      }
      return acc;
    }, {} as { [key: string]: string });

    data.append('data', JSON.stringify(nfData));
    validateNFMutation.mutate(data);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Validação de Nota Fiscal</h2>
        <p className="text-muted-foreground">
          Valide arquivos PDF de notas fiscais com os dados fornecidos
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload e Validação</CardTitle>
          <CardDescription>
            Faça upload do PDF da nota fiscal e preencha os dados para validação
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="file">Arquivo PDF da Nota Fiscal *</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="file"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="flex-1"
                />
                {selectedFile && (
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    <span>{selectedFile.name}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-2">
                <Button type="button" variant="secondary" onClick={() => setAll(true)}>
                  Selecionar todos
                </Button>
                <Button type="button" variant="outline" onClick={() => setAll(false)}>
                  Desmarcar todos
                </Button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Dados da Nota Fiscal</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="invoice_id">Número da Nota</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.invoice_id}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, invoice_id: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="invoice_id"
                        placeholder="Número da NF"
                        value={formData.invoice_id}
                        onChange={(e) => handleInputChange('invoice_id', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="invoice_date">Data de Emissão</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.invoice_date}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, invoice_date: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="invoice_date"
                        type="date"
                        value={formData.invoice_date}
                        onChange={(e) => handleInputChange('invoice_date', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="due_date">Data de Vencimento</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.due_date}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, due_date: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="due_date"
                        type="date"
                        value={formData.due_date}
                        onChange={(e) => handleInputChange('due_date', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="total_amount">Valor Total</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.total_amount}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, total_amount: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="total_amount"
                        placeholder="Ex: 1500.50"
                        value={formData.total_amount}
                        onChange={(e) => handleInputChange('total_amount', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Cedente (Fornecedor)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="supplier_name">Nome do Fornecedor</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.supplier_name}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, supplier_name: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="supplier_name"
                        placeholder="Nome da empresa"
                        value={formData.supplier_name}
                        onChange={(e) => handleInputChange('supplier_name', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="supplier_tax_id">Documento do Fornecedor (CNPJ/CPF)</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.supplier_tax_id}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, supplier_tax_id: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="supplier_tax_id"
                        placeholder="CNPJ/CPF"
                        value={formData.supplier_tax_id}
                        onChange={(e) => handleInputChange('supplier_tax_id', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="supplier_address">Endereço do Fornecedor</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.supplier_address}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, supplier_address: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="supplier_address"
                        placeholder="Rua Exemplo, 123, São Paulo, SP"
                        value={formData.supplier_address}
                        onChange={(e) => handleInputChange('supplier_address', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Sacado (Destinatário)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="receiver_name">Nome do Sacado</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.receiver_name}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, receiver_name: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="receiver_name"
                        placeholder="Nome da empresa compradora"
                        value={formData.receiver_name}
                        onChange={(e) => handleInputChange('receiver_name', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="receiver_tax_id">Documento do Sacado (CNPJ/CPF)</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.receiver_tax_id}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, receiver_tax_id: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="receiver_tax_id"
                        placeholder="CNPJ/CPF"
                        value={formData.receiver_tax_id}
                        onChange={(e) => handleInputChange('receiver_tax_id', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="receiver_email">E-mail do Sacado</Label>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={includeFields.receiver_email}
                            onCheckedChange={(checked) => setIncludeFields(prev => ({ ...prev, receiver_email: !!checked }))}
                          />
                          <span className="text-sm text-muted-foreground">Enviar</span>
                        </div>
                      </div>
                      <Input
                        id="receiver_email"
                        type="email"
                        placeholder="comprador@email.com"
                        value={formData.receiver_email}
                        onChange={(e) => handleInputChange('receiver_email', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={validateNFMutation.isPending || !selectedFile}
              className="w-full"
            >
              {validateNFMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Validando...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Validar Nota Fiscal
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
            <CardDescription>
              {validationResult.valid 
                ? 'Todos os campos foram validados com sucesso'
                : 'Alguns campos apresentaram problemas na validação'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {validationResult.fields.map((field, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{field.field_name}</h4>
                    <Badge variant={field.valid ? 'default' : 'destructive'}>
                      {field.valid ? 'Válido' : 'Inválido'}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                    <div>
                      <span className="font-medium">Valor enviado:</span>
                      <p className="text-muted-foreground">{field.request_value}</p>
                    </div>
                    <div>
                      <span className="font-medium">Valor extraído:</span>
                      <p className="text-muted-foreground">{field.extracted_value}</p>
                    </div>
                    <div>
                      <span className="font-medium">Confiança:</span>
                      <p className="text-muted-foreground">{(field.confidence_score * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                  {field.message && (
                    <p className="text-sm text-muted-foreground mt-2">{field.message}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
