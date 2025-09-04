import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { Split } from '../types/api'
import { formatCurrency } from '../lib/utils'
import { Download, Loader2, Search } from 'lucide-react'
import { useToast } from '../hooks/use-toast'

export function Receipts() {
  const { apiClient } = useApi()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [downloadingId, setDownloadingId] = useState<string | null>(null)

  const { data: splits, isLoading } = useQuery({
    queryKey: ['splits'],
    queryFn: () => apiClient?.get<Split[]>('/splits') || Promise.resolve([]),
    enabled: !!apiClient
  })

  const completedSplits = splits?.filter(split => 
    split.status === 'COMPLETED' && 
    (searchTerm === '' || 
     split.payment_batch_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     split.id?.includes(searchTerm))
  ) || []

  const handleDownloadReceipt = async (splitId: string) => {
    if (!apiClient) return

    setDownloadingId(splitId)
    try {
      const response = await fetch(`${apiClient['client'].defaults.baseURL}/receipts/${splitId}`, {
        method: 'GET',
        headers: await apiClient['authService'].generateAuthHeader('GET', `/receipts/${splitId}`)
      })

      if (!response.ok) {
        throw new Error('Erro ao baixar comprovante')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `comprovante-${splitId}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      toast({
        title: 'Comprovante baixado',
        description: 'O comprovante foi baixado com sucesso.'
      })
    } catch (error) {
      toast({
        title: 'Erro ao baixar comprovante',
        description: 'Não foi possível baixar o comprovante.',
        variant: 'destructive'
      })
    } finally {
      setDownloadingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Comprovantes</h2>
        <p className="text-muted-foreground">
          Baixe os comprovantes dos splits concluídos
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Comprovantes Disponíveis</CardTitle>
              <CardDescription>
                Comprovantes de splits concluídos disponíveis para download
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por ID ou nome..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : completedSplits.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nome do Lote</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Data Conclusão</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {completedSplits.map((split) => (
                  <TableRow key={split.id}>
                    <TableCell className="font-mono text-xs">
                      {split.id?.slice(0, 8)}...
                    </TableCell>
                    <TableCell>
                      {split.payment_batch_name || 'Sem nome'}
                    </TableCell>
                    <TableCell>
                      {formatCurrency(split.amount || 0)}
                    </TableCell>
                    <TableCell>
                      {split.updated_at ? new Date(split.updated_at).toLocaleDateString('pt-BR') : '-'}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => split.id && handleDownloadReceipt(split.id)}
                        disabled={downloadingId === split.id}
                      >
                        {downloadingId === split.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Download className="h-4 w-4" />
                        )}
                        <span className="ml-2">Baixar</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                {searchTerm ? 'Nenhum comprovante encontrado para a busca' : 'Nenhum comprovante disponível'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
