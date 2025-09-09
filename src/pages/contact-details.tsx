import { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../components/ui/alert-dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { useToast } from '../hooks/use-toast'
import { ContactAccountModel, ContactAccountExternalRequest, AccountIdRequest, FinancialInstitution } from '../types/api'
import { ArrowLeft, Loader2, Star, StarOff, Trash2 } from 'lucide-react'

export function ContactDetails() {
  const { id: contactId } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { apiClient } = useApi()
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: contacts } = useQuery({
    queryKey: ['contacts'],
    queryFn: () => apiClient?.getContacts() || Promise.resolve([]),
    enabled: !!apiClient
  })
  const contact = useMemo(() => contacts?.find((c) => c.id === contactId) || null, [contacts, contactId])

  const { data: banks } = useQuery({
    queryKey: ['financial-institutions'],
    queryFn: () => apiClient!.getFinancialInstitutions(),
    enabled: !!apiClient
  })

  const { data: accounts, isLoading: accountsLoading } = useQuery({
    queryKey: ['contact-accounts', contactId],
    queryFn: () => apiClient!.listContactAccounts({ contact_id: contactId }),
    enabled: !!apiClient && !!contactId
  })

  const { data: favorite, isLoading: favoriteLoading } = useQuery({
    queryKey: ['contact-favorite-account', contactId],
    queryFn: () => apiClient!.getFavoriteContactAccount({ contact_id: contactId }),
    enabled: !!apiClient && !!contactId
  })
  const favoriteId = favorite?.id

  const [bankCode, setBankCode] = useState('')
  const [agency, setAgency] = useState('')
  const [account, setAccount] = useState('')
  const [accountDigit, setAccountDigit] = useState('')
  const [accountType, setAccountType] = useState<'checking' | 'savings'>('checking')
  const [pixKeyType, setPixKeyType] = useState<'cpf' | 'cnpj' | 'email' | 'phone' | 'random' | ''>('')
  const [pixKey, setPixKey] = useState('')

  const createMutation = useMutation({
    mutationFn: (data: ContactAccountExternalRequest) => apiClient!.createContactAccount(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact-accounts', contactId] })
      toast({ title: 'Conta criada com sucesso' })
      setAgency('')
      setAccount('')
      setAccountDigit('')
      setPixKey('')
      setPixKeyType('')
    },
    onError: (error: unknown) => toast({ title: 'Erro ao criar conta', description: (error as { detail?: string })?.detail || 'Ocorreu um erro', variant: 'destructive' })
  })

  const favoriteMutation = useMutation({
    mutationFn: (data: AccountIdRequest) => apiClient!.setFavoriteContactAccount(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact-favorite-account', contactId] })
      toast({ title: 'Conta definida como favorita' })
    },
    onError: (error: unknown) => toast({ title: 'Erro ao definir favorita', description: (error as { detail?: string })?.detail || 'Ocorreu um erro', variant: 'destructive' })
  })

  const deleteMutation = useMutation({
    mutationFn: (data: AccountIdRequest) => apiClient!.deleteContactAccount(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact-accounts', contactId] })
      queryClient.invalidateQueries({ queryKey: ['contact-favorite-account', contactId] })
      toast({ title: 'Conta excluída com sucesso' })
    },
    onError: (error: unknown) => toast({ title: 'Erro ao excluir conta', description: (error as { detail?: string })?.detail || 'Ocorreu um erro', variant: 'destructive' })
  })

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactId || !bankCode || !agency || !account) {
      toast({ title: 'Preencha os campos obrigatórios', variant: 'destructive' })
      return
    }
    const payload: ContactAccountExternalRequest = {
      contact_id: contactId,
      bank_code: bankCode,
      agency,
      account,
      account_type: accountType,
      account_digit: accountDigit || undefined,
      pix_key: pixKey || undefined,
      pix_key_type: (pixKeyType as any) || undefined
    }
    createMutation.mutate(payload)
  }

  const banksOptions = (banks || []).filter((b: FinancialInstitution) => !!b.compe_number)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {contact?.name || 'Contato'}
            </h2>
            <p className="text-muted-foreground text-sm">{contact?.email}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">ID: <span className="font-mono">{contactId}</span></p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Contas Bancárias</CardTitle>
            <CardDescription>Gerencie as contas associadas ao contato</CardDescription>
          </CardHeader>
          <CardContent>
            {(accountsLoading || favoriteLoading) ? (
              <div className="flex items-center justify-center py-6">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : accounts && accounts.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Banco</TableHead>
                    <TableHead>Agência</TableHead>
                    <TableHead>Conta</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>PIX</TableHead>
                    <TableHead className="w-[160px]">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accounts.map((acc: ContactAccountModel) => (
                    <TableRow key={acc.id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono">{acc.bank_code}</span>
                          {acc.bank_name && <span className="text-muted-foreground text-xs">({acc.bank_name})</span>}
                          {favoriteId === acc.id && <Badge>Favorita</Badge>}
                        </div>
                      </TableCell>
                      <TableCell>{acc.agency}</TableCell>
                      <TableCell>{acc.account}{acc.account_digit ? `-${acc.account_digit}` : ''}</TableCell>
                      <TableCell>{acc.account_type === 'checking' ? 'Corrente' : 'Poupança'}</TableCell>
                      <TableCell>{acc.pix_key ? `${acc.pix_key_type}: ${acc.pix_key}` : '-'}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => acc.id && favoriteMutation.mutate({ account_id: acc.id, contact_id: contactId })} disabled={favoriteMutation.isPending}>
                            {favoriteMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : (favoriteId === acc.id ? <Star className="h-4 w-4" /> : <StarOff className="h-4 w-4" />)}
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
                                <AlertDialogDescription>Esta ação removerá a conta bancária definitivamente.</AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  onClick={() => acc.id && deleteMutation.mutate({ account_id: acc.id, contact_id: contactId })}>
                                  Excluir
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhuma conta cadastrada</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Adicionar Nova Conta</CardTitle>
            <CardDescription>Preencha os dados para cadastrar uma nova conta</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleCreate}>
              <div className="space-y-2">
                <Label>Banco</Label>
                <Select value={bankCode} onValueChange={setBankCode}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o banco" />
                  </SelectTrigger>
                  <SelectContent>
                    {banksOptions.map((b) => (
                      <SelectItem key={b.compe_number} value={b.compe_number!}>
                        {b.name} ({b.compe_number})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Agência</Label>
                  <Input value={agency} onChange={(e) => setAgency(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Tipo de Conta</Label>
                  <Select value={accountType} onValueChange={(v) => setAccountType(v as 'checking' | 'savings')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checking">Corrente</SelectItem>
                      <SelectItem value="savings">Poupança</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Conta</Label>
                  <Input value={account} onChange={(e) => setAccount(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Dígito</Label>
                  <Input value={accountDigit} onChange={(e) => setAccountDigit(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Tipo de PIX</Label>
                  <Select value={pixKeyType} onValueChange={(v) => setPixKeyType(v as 'cpf' | 'cnpj' | 'email' | 'phone' | 'random' | '')}>
                    <SelectTrigger><SelectValue placeholder="Opcional" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cpf">CPF</SelectItem>
                      <SelectItem value="cnpj">CNPJ</SelectItem>
                      <SelectItem value="email">E-mail</SelectItem>
                      <SelectItem value="phone">Telefone</SelectItem>
                      <SelectItem value="random">Aleatória</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Chave PIX (opcional)</Label>
                <Input value={pixKey} onChange={(e) => setPixKey(e.target.value)} placeholder="Se preencher, selecione o tipo" />
              </div>
              <div className="flex justify-end">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Adicionar Conta
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ContactDetails
