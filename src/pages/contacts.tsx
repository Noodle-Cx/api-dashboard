import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../components/ui/alert-dialog'
import { ContactModel, CreateContactRequest, UpdateEmailRequest } from '../types/api'
import { formatCPFCNPJ, validateCPFCNPJ } from '../lib/utils'
import { Plus, Trash2, Loader2, Mail } from 'lucide-react'
import { useToast } from '../hooks/use-toast'

export function Contacts() {
  const { apiClient } = useApi()
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<ContactModel | null>(null)
  const [editingEmail, setEditingEmail] = useState('')

  const { data: contacts, isLoading } = useQuery({
    queryKey: ['contacts'],
    queryFn: () => apiClient?.getContacts() || Promise.resolve([]),
    enabled: !!apiClient
  })

  const createContactMutation = useMutation({
    mutationFn: (data: CreateContactRequest) => apiClient!.createContact(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      setIsCreateDialogOpen(false)
      toast({
        title: 'Contato criado com sucesso',
        description: 'O contato foi adicionado ao sistema.'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro ao criar contato',
        description: (error as { detail?: string })?.detail || 'Ocorreu um erro inesperado',
        variant: 'destructive'
      })
    }
  })

  const updateEmailMutation = useMutation({
    mutationFn: (data: UpdateEmailRequest) => apiClient!.updateContactEmail(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      setEditingContact(null)
      toast({
        title: 'Email atualizado com sucesso',
        description: 'O email do contato foi atualizado.'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro ao atualizar email',
        description: (error as { detail?: string })?.detail || 'Ocorreu um erro inesperado',
        variant: 'destructive'
      })
    }
  })

  const deleteContactMutation = useMutation({
    mutationFn: (contactId: string) => apiClient!.deleteContact(contactId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      toast({
        title: 'Contato excluído com sucesso',
        description: 'O contato foi removido do sistema.'
      })
    },
    onError: (error: unknown) => {
      toast({
        title: 'Erro ao excluir contato',
        description: (error as { detail?: string })?.detail || 'Ocorreu um erro inesperado',
        variant: 'destructive'
      })
    }
  })

  const handleCreateContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    const taxId = formData.get('tax_id') as string
    if (!validateCPFCNPJ(taxId)) {
      toast({
        title: 'CPF/CNPJ inválido',
        description: 'Por favor, insira um CPF ou CNPJ válido.',
        variant: 'destructive'
      })
      return
    }

    const contactData: CreateContactRequest = {
      tax_id: taxId.replace(/\D/g, ''),
      name: formData.get('name') as string,
      email: formData.get('email') as string || undefined
    }

    createContactMutation.mutate(contactData)
  }

  const handleUpdateEmail = () => {
    if (!editingContact) return

    const updateData: UpdateEmailRequest = {
      contact_id: editingContact.id,
      tax_id: editingContact.tax_id,
      email: editingEmail
    }

    updateEmailMutation.mutate(updateData)
  }

  const startEditingEmail = (contact: ContactModel) => {
    setEditingContact(contact)
    setEditingEmail(contact.email || '')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Contatos</h2>
          <p className="text-muted-foreground">
            Gerencie seus contatos e informações bancárias
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Contato
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Criar Novo Contato</DialogTitle>
              <DialogDescription>
                Adicione um novo contato ao sistema
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateContact} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Nome completo"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="tax_id">CPF/CNPJ</Label>
                <Input
                  id="tax_id"
                  name="tax_id"
                  placeholder="000.000.000-00 ou 00.000.000/0000-00"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email (opcional)</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="email@exemplo.com"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={createContactMutation.isPending}>
                  {createContactMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Criar Contato
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Contatos</CardTitle>
          <CardDescription>
            Visualize e gerencie todos os seus contatos
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : contacts && contacts.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>CPF/CNPJ</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Conta Bancária</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell className="font-medium">
                      {contact.name}
                    </TableCell>
                    <TableCell className="font-mono">
                      {formatCPFCNPJ(contact.tax_id)}
                    </TableCell>
                    <TableCell>
                      {contact.email || (
                        <span className="text-muted-foreground">Não informado</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={contact.has_bank_account ? 'default' : 'secondary'}>
                        {contact.has_bank_account ? 'Configurada' : 'Não configurada'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/contacts/${contact.id}`}>Detalhes</Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEditingEmail(contact)}
                        >
                          <Mail className="h-4 w-4" />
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
                              <AlertDialogDescription>
                                Tem certeza que deseja excluir o contato "{contact.name}"? 
                                Esta ação não pode ser desfeita.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => contact.id && deleteContactMutation.mutate(contact.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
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
            <div className="text-center py-8">
              <p className="text-muted-foreground">Nenhum contato encontrado</p>
            </div>
          )}
        </CardContent>
      </Card>

      {editingContact && (
        <Dialog open={!!editingContact} onOpenChange={() => setEditingContact(null)}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>Editar Email</DialogTitle>
              <DialogDescription>
                Atualize o email do contato {editingContact.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="editEmail">Email</Label>
                <Input
                  id="editEmail"
                  type="email"
                  value={editingEmail}
                  onChange={(e) => setEditingEmail(e.target.value)}
                  placeholder="email@exemplo.com"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setEditingContact(null)}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleUpdateEmail}
                  disabled={updateEmailMutation.isPending}
                >
                  {updateEmailMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Salvar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
