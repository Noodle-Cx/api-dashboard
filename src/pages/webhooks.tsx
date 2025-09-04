import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Badge } from '../components/ui/badge'
import { useToast } from '../hooks/use-toast'
import { Webhook, Plus, Trash2, TestTube, Loader2, Edit } from 'lucide-react'
import { WebhookResponse, CreateWebhookRequest, UpdateWebhookRequest } from '../types/api'
import { useApi } from '../context/api-context'

export function Webhooks() {
  const { toast } = useToast()
  const { apiClient } = useApi()
  const [webhooks, setWebhooks] = useState<WebhookResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [newWebhookUrl, setNewWebhookUrl] = useState('')
  const [editingWebhook, setEditingWebhook] = useState<{ id: string; url: string } | null>(null)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    loadWebhooks()
  }, [])

  const loadWebhooks = async () => {
    if (!apiClient) return
    
    try {
      setLoading(true)
      const webhooksList = await apiClient.getWebhooks()
      setWebhooks(webhooksList)
    } catch (error: any) {
      toast({
        title: 'Erro ao carregar webhooks',
        description: error.detail || 'Erro desconhecido',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const addWebhook = async () => {
    if (!apiClient) return
    
    if (!newWebhookUrl.trim()) {
      toast({
        title: 'URL obrigatória',
        description: 'Informe a URL do webhook',
        variant: 'destructive'
      })
      return
    }

    try {
      setActionLoading('add')
      const data: CreateWebhookRequest = {
        webhook_url: newWebhookUrl.trim()
      }
      const newWebhook = await apiClient.createWebhook(data)
      setWebhooks(prev => [...prev, newWebhook])
      setNewWebhookUrl('')
      toast({
        title: 'Webhook adicionado',
        description: 'Webhook configurado com sucesso',
        variant: 'default'
      })
    } catch (error: any) {
      toast({
        title: 'Erro ao adicionar webhook',
        description: error.detail || 'Erro desconhecido',
        variant: 'destructive'
      })
    } finally {
      setActionLoading(null)
    }
  }

  const removeWebhook = async (webhookId: string) => {
    if (!apiClient) return
    
    try {
      setActionLoading(`delete-${webhookId}`)
      await apiClient.deleteWebhook(webhookId)
      setWebhooks(prev => prev.filter(w => w.id !== webhookId))
      toast({
        title: 'Webhook removido',
        description: 'Webhook removido com sucesso',
        variant: 'default'
      })
    } catch (error: any) {
      toast({
        title: 'Erro ao remover webhook',
        description: error.detail || 'Erro desconhecido',
        variant: 'destructive'
      })
    } finally {
      setActionLoading(null)
    }
  }

  const toggleWebhookActive = async (webhook: WebhookResponse) => {
    if (!apiClient) return
    
    try {
      setActionLoading(`toggle-${webhook.id}`)
      const data: UpdateWebhookRequest = {
        active: !webhook.active
      }
      const updatedWebhook = await apiClient.updateWebhook(webhook.id, data)
      setWebhooks(prev => prev.map(w => w.id === webhook.id ? updatedWebhook : w))
      toast({
        title: 'Webhook atualizado',
        description: `Webhook ${updatedWebhook.active ? 'ativado' : 'desativado'} com sucesso`,
        variant: 'default'
      })
    } catch (error: any) {
      toast({
        title: 'Erro ao atualizar webhook',
        description: error.detail || 'Erro desconhecido',
        variant: 'destructive'
      })
    } finally {
      setActionLoading(null)
    }
  }

  const startEditWebhook = (webhook: WebhookResponse) => {
    setEditingWebhook({ id: webhook.id, url: webhook.webhook_url })
  }

  const saveEditWebhook = async () => {
    if (!apiClient || !editingWebhook) return
    
    if (!editingWebhook.url.trim()) {
      toast({
        title: 'URL obrigatória',
        description: 'Informe a URL do webhook',
        variant: 'destructive'
      })
      return
    }

    try {
      setActionLoading(`edit-${editingWebhook.id}`)
      const data: UpdateWebhookRequest = {
        webhook_url: editingWebhook.url.trim()
      }
      const updatedWebhook = await apiClient.updateWebhook(editingWebhook.id, data)
      setWebhooks(prev => prev.map(w => w.id === editingWebhook.id ? updatedWebhook : w))
      setEditingWebhook(null)
      toast({
        title: 'Webhook atualizado',
        description: 'URL do webhook atualizada com sucesso',
        variant: 'default'
      })
    } catch (error: any) {
      toast({
        title: 'Erro ao atualizar webhook',
        description: error.detail || 'Erro desconhecido',
        variant: 'destructive'
      })
    } finally {
      setActionLoading(null)
    }
  }

  const cancelEditWebhook = () => {
    setEditingWebhook(null)
  }

  const testWebhook = () => {
    toast({
      title: 'Funcionalidade em desenvolvimento',
      description: 'A funcionalidade de teste será implementada em breve',
      variant: 'default'
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Gerenciamento de Webhooks</h2>
        <p className="text-muted-foreground">
          Configure URLs de webhook para receber notificações de eventos da API
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Webhooks Configurados</CardTitle>
          <CardDescription>
            Lista de webhooks ativos e suas configurações
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Carregando webhooks...</p>
            </div>
          ) : webhooks.length === 0 ? (
            <div className="text-center py-8">
              <Webhook className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum webhook configurado</p>
            </div>
          ) : (
            <div className="space-y-4">
              {webhooks.map((webhook) => (
                <div key={webhook.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2 flex-1">
                      {editingWebhook?.id === webhook.id ? (
                        <div className="flex items-center space-x-2 flex-1">
                          <Input
                            value={editingWebhook.url}
                            onChange={(e) => setEditingWebhook({ ...editingWebhook, url: e.target.value })}
                            placeholder="https://seu-site.com/webhook"
                            className="flex-1"
                          />
                          <Button
                            size="sm"
                            onClick={saveEditWebhook}
                            disabled={actionLoading === `edit-${webhook.id}`}
                          >
                            {actionLoading === `edit-${webhook.id}` ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              'Salvar'
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={cancelEditWebhook}
                            disabled={actionLoading === `edit-${webhook.id}`}
                          >
                            Cancelar
                          </Button>
                        </div>
                      ) : (
                        <>
                          <h3 className="font-medium break-all">{webhook.webhook_url}</h3>
                          <Badge variant={webhook.active ? 'default' : 'secondary'}>
                            {webhook.active ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </>
                      )}
                    </div>
                    {editingWebhook?.id !== webhook.id && (
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => testWebhook()}
                        >
                          <TestTube className="h-4 w-4 mr-2" />
                          Testar
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEditWebhook(webhook)}
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleWebhookActive(webhook)}
                          disabled={actionLoading === `toggle-${webhook.id}`}
                        >
                          {actionLoading === `toggle-${webhook.id}` ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          ) : null}
                          {webhook.active ? 'Desativar' : 'Ativar'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeWebhook(webhook.id)}
                          disabled={actionLoading === `delete-${webhook.id}`}
                        >
                          {actionLoading === `delete-${webhook.id}` ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {webhook.created_at && (
                    <div className="text-sm text-muted-foreground">
                      Criado em: {new Date(webhook.created_at).toLocaleString('pt-BR')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Adicionar Novo Webhook</CardTitle>
          <CardDescription>
            Configure um novo webhook para receber notificações
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="webhook-url">URL do Webhook *</Label>
              <Input
                id="webhook-url"
                placeholder="https://seu-site.com/webhook"
                value={newWebhookUrl}
                onChange={(e) => setNewWebhookUrl(e.target.value)}
              />
            </div>

            <Button 
              onClick={addWebhook} 
              className="w-full"
              disabled={actionLoading === 'add'}
            >
              {actionLoading === 'add' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Plus className="mr-2 h-4 w-4" />
              )}
              Adicionar Webhook
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Informações sobre Webhooks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-medium">Como funcionam os webhooks:</h4>
              <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-1">
                <li>Os webhooks são chamadas HTTP POST enviadas para suas URLs configuradas</li>
                <li>Cada evento gera uma notificação com dados relevantes no corpo da requisição</li>
                <li>Sua aplicação deve responder com status HTTP 200 para confirmar o recebimento</li>
                <li>Em caso de falha, tentativas de reenvio serão feitas automaticamente</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium">Configuração:</h4>
              <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-1">
                <li>Configure URLs válidas que possam receber requisições POST</li>
                <li>Webhooks podem ser ativados ou desativados conforme necessário</li>
                <li>Use a funcionalidade de teste para verificar a conectividade</li>
                <li>URLs podem ser editadas a qualquer momento</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
