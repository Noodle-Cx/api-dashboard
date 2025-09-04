import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Badge } from '../components/ui/badge'
import { Checkbox } from '../components/ui/checkbox'
import { useToast } from '../hooks/use-toast'
import { Webhook, Plus, Trash2, Save, TestTube } from 'lucide-react'
import { WebhookConfig } from '../types/api'

export function Webhooks() {
  const { toast } = useToast()
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([
    {
      url: 'https://example.com/webhook',
      events: ['split.created', 'split.paid'],
      active: true
    }
  ])

  const [newWebhook, setNewWebhook] = useState<WebhookConfig>({
    url: '',
    events: [],
    active: true
  })

  const availableEvents = [
    'split.created',
    'split.paid',
    'split.failed',
    'contact.created',
    'contact.updated',
    'contact.deleted',
    'account.validated',
    'nf.validated',
    'qr_code.created'
  ]

  const addWebhook = () => {
    if (!newWebhook.url) {
      toast({
        title: 'URL obrigatória',
        description: 'Informe a URL do webhook',
        variant: 'destructive'
      })
      return
    }

    if (newWebhook.events.length === 0) {
      toast({
        title: 'Eventos obrigatórios',
        description: 'Selecione pelo menos um evento',
        variant: 'destructive'
      })
      return
    }

    setWebhooks(prev => [...prev, { ...newWebhook }])
    setNewWebhook({ url: '', events: [], active: true })
    toast({
      title: 'Webhook adicionado',
      description: 'Webhook configurado com sucesso',
      variant: 'default'
    })
  }

  const removeWebhook = (index: number) => {
    setWebhooks(prev => prev.filter((_, i) => i !== index))
    toast({
      title: 'Webhook removido',
      description: 'Webhook removido da configuração',
      variant: 'default'
    })
  }

  const toggleWebhookActive = (index: number) => {
    setWebhooks(prev => prev.map((webhook, i) => 
      i === index ? { ...webhook, active: !webhook.active } : webhook
    ))
  }

  const toggleEvent = (event: string, isNew: boolean = false) => {
    if (isNew) {
      setNewWebhook((prev: WebhookConfig) => ({
        ...prev,
        events: prev.events.includes(event)
          ? prev.events.filter((e: string) => e !== event)
          : [...prev.events, event]
      }))
    }
  }

  const testWebhook = (webhook: WebhookConfig) => {
    toast({
      title: 'Teste enviado',
      description: `Teste enviado para ${webhook.url}`,
      variant: 'default'
    })
  }

  const saveConfiguration = () => {
    toast({
      title: 'Configuração salva',
      description: 'Configuração de webhooks salva com sucesso',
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
          {webhooks.length === 0 ? (
            <div className="text-center py-8">
              <Webhook className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum webhook configurado</p>
            </div>
          ) : (
            <div className="space-y-4">
              {webhooks.map((webhook, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium">{webhook.url}</h3>
                      <Badge variant={webhook.active ? 'default' : 'secondary'}>
                        {webhook.active ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => testWebhook(webhook)}
                      >
                        <TestTube className="h-4 w-4 mr-2" />
                        Testar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleWebhookActive(index)}
                      >
                        {webhook.active ? 'Desativar' : 'Ativar'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeWebhook(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <span className="font-medium text-sm">Eventos:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {webhook.events.map((event: string) => (
                        <Badge key={event} variant="outline" className="text-xs">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>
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
                value={newWebhook.url}
                onChange={(e) => setNewWebhook((prev: WebhookConfig) => ({ ...prev, url: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Eventos *</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {availableEvents.map((event) => (
                  <div key={event} className="flex items-center space-x-2">
                    <Checkbox
                      id={`event-${event}`}
                      checked={newWebhook.events.includes(event)}
                      onCheckedChange={() => toggleEvent(event, true)}
                    />
                    <Label htmlFor={`event-${event}`} className="text-sm">
                      {event}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="webhook-active"
                checked={newWebhook.active}
                onCheckedChange={(checked) => setNewWebhook((prev: WebhookConfig) => ({ ...prev, active: checked as boolean }))}
              />
              <Label htmlFor="webhook-active">Webhook ativo</Label>
            </div>

            <Button onClick={addWebhook} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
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
              <h4 className="font-medium">Eventos disponíveis:</h4>
              <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-1">
                <li><code>split.created</code> - Quando um novo split é criado</li>
                <li><code>split.paid</code> - Quando um split é pago com sucesso</li>
                <li><code>split.failed</code> - Quando um pagamento de split falha</li>
                <li><code>contact.created</code> - Quando um novo contato é criado</li>
                <li><code>contact.updated</code> - Quando um contato é atualizado</li>
                <li><code>contact.deleted</code> - Quando um contato é excluído</li>
                <li><code>account.validated</code> - Quando uma conta bancária é validada</li>
                <li><code>nf.validated</code> - Quando uma nota fiscal é validada</li>
                <li><code>qr_code.created</code> - Quando um QR code é gerado</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={saveConfiguration}>
          <Save className="mr-2 h-4 w-4" />
          Salvar Configuração
        </Button>
      </div>
    </div>
  )
}
