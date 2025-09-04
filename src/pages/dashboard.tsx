import { useQuery } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { Skeleton } from '../components/ui/skeleton'
import { Split, ContactModel } from '../types/api'
import { formatCurrency } from '../lib/utils'
import { Split as SplitIcon, Users, DollarSign, Clock } from 'lucide-react'

export function Dashboard() {
  const { apiClient } = useApi()

  const { data: splits, isLoading: splitsLoading } = useQuery({
    queryKey: ['splits'],
    queryFn: () => apiClient?.get<Split[]>('/splits') || Promise.resolve([]),
    enabled: !!apiClient
  })

  const { data: contacts, isLoading: contactsLoading } = useQuery({
    queryKey: ['contacts'],
    queryFn: () => apiClient?.get<ContactModel[]>('/contacts') || Promise.resolve([]),
    enabled: !!apiClient
  })

  const pendingSplits = splits?.filter(split => split.status === 'PENDING') || []
  const totalAmount = splits?.reduce((sum, split) => sum + (split.amount || 0), 0) || 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Visão geral das suas operações na API Externa da Noodle
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Splits</CardTitle>
            <SplitIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {splitsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{splits?.length || 0}</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Splits Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {splitsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{pendingSplits.length}</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Contatos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {contactsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{contacts?.length || 0}</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {splitsLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="text-2xl font-bold">{formatCurrency(totalAmount)}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Splits Recentes</CardTitle>
            <CardDescription>
              Últimos splits criados no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            {splitsLoading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[200px]" />
                      <Skeleton className="h-4 w-[100px]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : splits && splits.length > 0 ? (
              <div className="space-y-4">
                {splits.slice(0, 5).map((split) => (
                  <div key={split.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">
                        {split.payment_batch_name || `Split ${split.id?.slice(0, 8)}`}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {split.created_at ? new Date(split.created_at).toLocaleDateString('pt-BR') : 'Data não disponível'}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">
                        {formatCurrency(split.amount || 0)}
                      </span>
                      <Badge variant={split.status === 'COMPLETED' ? 'default' : 'secondary'}>
                        {split.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhum split encontrado</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contatos Recentes</CardTitle>
            <CardDescription>
              Últimos contatos cadastrados
            </CardDescription>
          </CardHeader>
          <CardContent>
            {contactsLoading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[200px]" />
                      <Skeleton className="h-4 w-[100px]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : contacts && contacts.length > 0 ? (
              <div className="space-y-4">
                {contacts.slice(0, 5).map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.email}</p>
                    </div>
                    <Badge variant={contact.has_bank_account ? 'default' : 'secondary'}>
                      {contact.has_bank_account ? 'Com conta' : 'Sem conta'}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhum contato encontrado</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
