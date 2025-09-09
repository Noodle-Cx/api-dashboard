import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Split, SplitPayment, CreateSplitRequest, StatusSplitEnum } from '../types/api'
import { formatCurrency } from '../lib/utils'
import { Plus, Eye, Play, Loader2, Filter, Search, MoreHorizontal, Download } from 'lucide-react'
import { useToast } from '../hooks/use-toast'

export function Splits() {
  const { apiClient } = useApi()
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [selectedStatus, setSelectedStatus] = useState<StatusSplitEnum | 'ALL'>('ALL')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [selectedSplit, setSelectedSplit] = useState<Split | null>(null)
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>('all')
  const [paymentSearch, setPaymentSearch] = useState('')
  const [downloadingSplitReceipt, setDownloadingSplitReceipt] = useState(false)
  const [downloadingPaymentId, setDownloadingPaymentId] = useState<string | null>(null)

  const { data: splits, isLoading } = useQuery({
    queryKey: ['splits', selectedStatus],
    queryFn: () => apiClient?.getSplits() || Promise.resolve([]),
    enabled: !!apiClient
  })

  const splitId = selectedSplit?._id || selectedSplit?.id

  const { data: splitPayments, isLoading: isLoadingPayments } = useQuery<SplitPayment[]>({
    queryKey: ['split-payments', splitId],
    queryFn: () => splitId ? apiClient!.getSplitPayments(splitId) : Promise.resolve([]),
    enabled: !!splitId && !!apiClient
  })

  const createSplitMutation = useMutation({
    mutationFn: (data: CreateSplitRequest) => apiClient!.createSplit(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['splits'] })
      setIsCreateDialogOpen(false)
      toast({
        title: 'Split criado com sucesso',
        description: 'O split foi criado e está sendo processado.'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro ao criar split',
        description: (error as { detail?: string })?.detail || 'Ocorreu um erro inesperado',
        variant: 'destructive'
      })
    }
  })

  const paySplitMutation = useMutation({
    mutationFn: (splitId: string) => apiClient!.paySplit(splitId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['splits'] })
      toast({
        title: 'Pagamento iniciado',
        description: 'O pagamento do split foi iniciado com sucesso.'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro ao pagar split',
        description: (error as { detail?: string })?.detail || 'Ocorreu um erro inesperado',
        variant: 'destructive'
      })
    }
  })

  const setPaymentWithholdMutation = useMutation({
    mutationFn: ({ paymentId, withhold }: { paymentId: string; withhold: boolean }) =>
      apiClient!.setPaymentWithhold(paymentId, withhold),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['split-payments', selectedSplit?.id] })
      toast({
        title: 'Sucesso',
        description: 'Status de retenção atualizado!'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro',
        description: (error as { detail?: string }).detail || 'Erro ao atualizar retenção',
        variant: 'destructive'
      })
    }
  })

  const setPaymentAsPaidMutation = useMutation({
    mutationFn: (paymentId: string) => apiClient!.setPaymentAsPaid(paymentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['split-payments', selectedSplit?.id] })
      toast({
        title: 'Sucesso',
        description: 'Pagamento marcado como pago!'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro',
        description: (error as { detail?: string }).detail || 'Erro ao marcar como pago',
        variant: 'destructive'
      })
    }
  })

  const setPaymentAsPendingMutation = useMutation({
    mutationFn: (paymentId: string) => apiClient!.setPaymentAsPending(paymentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['split-payments', selectedSplit?.id] })
      toast({
        title: 'Sucesso',
        description: 'Pagamento marcado como pendente!'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro',
        description: (error as { detail?: string })?.detail || 'Erro ao marcar como pendente',
        variant: 'destructive'
      })
    }
  })

  const handleCreateSplit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    const splitData: CreateSplitRequest = {
      tax_id: formData.get('taxId') as string,
      payment_batch_name: formData.get('paymentBatchName') as string,
      amount: parseFloat(formData.get('amount') as string),
      date_start: formData.get('dateStart') as string,
      date_end: formData.get('dateEnd') as string,
      payments: []
    }

    createSplitMutation.mutate(splitData)
  }

  const getStatusBadgeVariant = (status?: StatusSplitEnum) => {
    switch (status) {
      case 'COMPLETED': return 'default'
      case 'PROCESSING': return 'secondary'
      case 'PENDING': return 'outline'
      case 'FAILED': return 'destructive'
      case 'CANCELLED': return 'destructive'
      default: return 'outline'
    }
  }

  const getPaymentStatusBadge = (status: string | null | undefined) => {
    if (!status) return <Badge variant="secondary">Desconhecido</Badge>
    
    switch (status.toLowerCase()) {
      case 'paid':
        return <Badge variant="default" className="bg-green-500">Pago</Badge>
      case 'pending':
        return <Badge variant="secondary">Pendente</Badge>
      case 'on_hold':
        return <Badge variant="destructive">Retido</Badge>
      case 'error':
        return <Badge variant="destructive">Erro</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatDate = (date: string | null | undefined) => {
    if (!date) return '-'
    return new Date(date).toLocaleDateString('pt-BR')
  }

  const handleDownloadSplitReceipt = async () => {
    if (!apiClient || !selectedSplit) return
    const splitId = selectedSplit.id || selectedSplit._id
    if (!splitId) return

    setDownloadingSplitReceipt(true)
    try {
      const blob = await apiClient.downloadReceipt(splitId)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `comprovante-${splitId}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast({ title: 'Comprovante baixado', description: 'O comprovante do split foi baixado com sucesso.' })
    } catch (error) {
      console.error('Erro ao baixar comprovante do split:', error)
      toast({ title: 'Erro ao baixar comprovante', description: 'Não foi possível baixar o comprovante do split.', variant: 'destructive' })
    } finally {
      setDownloadingSplitReceipt(false)
    }
  }

  const handleDownloadPaymentReceipt = async (paymentId?: string) => {
    if (!apiClient || !paymentId) return
    setDownloadingPaymentId(paymentId)
    try {
      const blob = await apiClient.downloadPaymentReceipt(paymentId)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `comprovante-${paymentId}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast({ title: 'Comprovante baixado', description: 'O comprovante do pagamento foi baixado com sucesso.' })
    } catch (error) {
      console.error('Erro ao baixar comprovante do pagamento:', error)
      toast({ title: 'Endpoint indisponível', description: 'Não foi possível gerar o comprovante do pagamento (verifique se o endpoint existe).', variant: 'destructive' })
    } finally {
      setDownloadingPaymentId(null)
    }
  }

  const filteredPayments = splitPayments?.filter(payment => {
    const matchesStatus = paymentStatusFilter === 'all' || payment.status === paymentStatusFilter
    const matchesSearch = !paymentSearch || 
      payment.name?.toLowerCase().includes(paymentSearch.toLowerCase()) ||
      payment.email?.toLowerCase().includes(paymentSearch.toLowerCase())
    return matchesStatus && matchesSearch
  }) || []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Splits</h2>
          <p className="text-muted-foreground">
            Gerencie seus lotes de pagamento e divisões
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Split
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Criar Novo Split</DialogTitle>
              <DialogDescription>
                Crie um novo lote de pagamento para divisão de valores
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateSplit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taxId">CPF/CNPJ</Label>
                  <Input
                    id="taxId"
                    name="taxId"
                    placeholder="00.000.000/0000-00"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Valor Total</Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="paymentBatchName">Nome do Lote</Label>
                <Input
                  id="paymentBatchName"
                  name="paymentBatchName"
                  placeholder="Nome identificador do lote"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dateStart">Data Início</Label>
                  <Input
                    id="dateStart"
                    name="dateStart"
                    type="date"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateEnd">Data Fim</Label>
                  <Input
                    id="dateEnd"
                    name="dateEnd"
                    type="date"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={createSplitMutation.isPending}>
                  {createSplitMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Criar Split
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Lista de Splits</CardTitle>
              <CardDescription>
                Visualize e gerencie todos os seus splits
              </CardDescription>
            </div>
            <Select
              value={selectedStatus}
              onValueChange={(value) => setSelectedStatus(value as StatusSplitEnum | 'ALL')}
            >
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Todos</SelectItem>
                <SelectItem value="PENDING">Pendente</SelectItem>
                <SelectItem value="PROCESSING">Processando</SelectItem>
                <SelectItem value="COMPLETED">Concluído</SelectItem>
                <SelectItem value="FAILED">Falhou</SelectItem>
                <SelectItem value="CANCELLED">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : splits && splits.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nome do Lote</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data Criação</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {splits.map((split) => (
                  <TableRow key={split._id}>
                    <TableCell className="font-mono text-xs">
                      {split._id?.slice(0, 8)}...
                    </TableCell>
                    <TableCell>
                      {split.payment_batch_name || 'Sem nome'}
                    </TableCell>
                    <TableCell>
                      {formatCurrency(split.amount || 0)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(split.status)}>
                        {split.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {split.created_at ? new Date(split.created_at).toLocaleDateString('pt-BR') : '-'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedSplit(split)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {split.status === 'PENDING' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => split._id && paySplitMutation.mutate(split._id)}
                            disabled={paySplitMutation.isPending}
                          >
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Nenhum split encontrado</p>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedSplit && (
        <Dialog open={!!selectedSplit} onOpenChange={() => setSelectedSplit(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Detalhes do Split</DialogTitle>
              <DialogDescription>
                Informações detalhadas sobre o split e seus pagamentos
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Informações Gerais</TabsTrigger>
                <TabsTrigger value="payments">Pagamentos</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>ID</Label>
                    <p className="text-sm font-mono">{selectedSplit._id}</p>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <Badge variant={getStatusBadgeVariant(selectedSplit.status)}>
                      {selectedSplit.status}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label>Nome do Lote</Label>
                  <p className="text-sm">{selectedSplit.payment_batch_name || 'Sem nome'}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Valor Total</Label>
                    <p className="text-sm">{formatCurrency(selectedSplit.amount || 0)}</p>
                  </div>
                  <div>
                    <Label>CPF/CNPJ</Label>
                    <p className="text-sm">{selectedSplit.tax_id || '-'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Data Início</Label>
                    <p className="text-sm">{formatDate((selectedSplit as Split & { date_start?: string; dateStart?: string }).date_start || (selectedSplit as Split & { date_start?: string; dateStart?: string }).dateStart)}</p>
                  </div>
                  <div>
                    <Label>Data Fim</Label>
                    <p className="text-sm">{formatDate((selectedSplit as Split & { date_end?: string; dateEnd?: string }).date_end || (selectedSplit as Split & { date_end?: string; dateEnd?: string }).dateEnd)}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="payments" className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Buscar por nome ou email..."
                        value={paymentSearch}
                        onChange={(e) => setPaymentSearch(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={paymentStatusFilter} onValueChange={setPaymentStatusFilter}>
                      <SelectTrigger className="w-[180px]">
                        <Filter className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Filtrar por status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos os status</SelectItem>
                        <SelectItem value="pending">Pendente</SelectItem>
                        <SelectItem value="paid">Pago</SelectItem>
                        <SelectItem value="on_hold">Retido</SelectItem>
                        <SelectItem value="error">Erro</SelectItem>
                      </SelectContent>
                    </Select>
                    {selectedSplit?.status === 'COMPLETED' && (
                      <Button variant="outline" onClick={handleDownloadSplitReceipt} disabled={downloadingSplitReceipt}>
                        {downloadingSplitReceipt ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                        Baixar Comprovante do Split
                      </Button>
                    )}
                  </div>
                </div>

                {isLoadingPayments ? (
                  <div className="text-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                    <p className="text-muted-foreground mt-2">Carregando pagamentos...</p>
                  </div>
                ) : filteredPayments.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Nenhum pagamento encontrado</p>
                  </div>
                ) : (
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nome</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Valor</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Data de Pagamento</TableHead>
                          <TableHead>Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredPayments.map((payment) => (
                          <TableRow key={payment._id}>
                            <TableCell className="font-medium">
                              {payment.name || '-'}
                            </TableCell>
                            <TableCell>{payment.email || '-'}</TableCell>
                            <TableCell>{formatCurrency(payment.amount || 0)}</TableCell>
                            <TableCell>{getPaymentStatusBadge(payment.status)}</TableCell>
                            <TableCell>{formatDate(payment.updated_at)}</TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  {payment.status !== 'on_hold' ? (
                                    <DropdownMenuItem
                                      onClick={() => payment._id && setPaymentWithholdMutation.mutate({
                                        paymentId: payment._id,
                                        withhold: true
                                      })}
                                      disabled={setPaymentWithholdMutation.isPending || !payment._id}
                                    >
                                      Reter Pagamento
                                    </DropdownMenuItem>
                                  ) : (
                                    <DropdownMenuItem
                                      onClick={() => payment._id && setPaymentWithholdMutation.mutate({
                                        paymentId: payment._id,
                                        withhold: false
                                      })}
                                      disabled={setPaymentWithholdMutation.isPending || !payment._id}
                                    >
                                      Liberar Pagamento
                                    </DropdownMenuItem>
                                  )}
                                  {payment.status !== 'paid' && (
                                    <DropdownMenuItem
                                      onClick={() => payment._id && setPaymentAsPaidMutation.mutate(payment._id)}
                                      disabled={setPaymentAsPaidMutation.isPending || !payment._id}
                                    >
                                      Marcar como Pago
                                    </DropdownMenuItem>
                                  )}
                                  {payment.status === 'paid' && (
                                    <>
                                      <DropdownMenuItem
                                        onClick={() => payment._id && setPaymentAsPendingMutation.mutate(payment._id)}
                                        disabled={setPaymentAsPendingMutation.isPending || !payment._id}
                                      >
                                        Marcar como Pendente
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() => handleDownloadPaymentReceipt(payment._id)}
                                        disabled={downloadingPaymentId === payment._id || !payment._id}
                                      >
                                        {downloadingPaymentId === payment._id ? 'Gerando Comprovante...' : 'Gerar Comprovante'}
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
