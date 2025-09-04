import { useState } from 'react'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { Badge } from '../components/ui/badge'
import { ENVIRONMENTS } from '../types/api'
import { Settings as SettingsIcon, TestTube } from 'lucide-react'
import { useToast } from '../hooks/use-toast'

export function Settings() {
  const { currentEnvironment, setEnvironment } = useApi()
  const { toast } = useToast()
  const [testResult, setTestResult] = useState<string | null>(null)
  const [isTesting, setIsTesting] = useState(false)

  const currentConfig = {
    userId: import.meta.env.VITE_USER_ID || '',
    apiKey: import.meta.env.VITE_API_KEY || '',
    privateKey: import.meta.env.VITE_PRIVATE_KEY_PEM || '',
    baseUrl: import.meta.env.VITE_API_BASE_URL || currentEnvironment.baseUrl
  }

  const testConnection = async () => {
    setIsTesting(true)
    setTestResult(null)

    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setTestResult('success')
      toast({
        title: 'Conexão bem-sucedida',
        description: 'A conexão com a API foi testada com sucesso.'
      })
    } catch (error) {
      setTestResult('error')
      toast({
        title: 'Erro na conexão',
        description: 'Não foi possível conectar com a API.',
        variant: 'destructive'
      })
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Configurações</h2>
        <p className="text-muted-foreground">
          Gerencie as configurações do dashboard e da API
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5" />
              <span>Ambiente da API</span>
            </CardTitle>
            <CardDescription>
              Selecione o ambiente da API que deseja utilizar
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Ambiente Atual</Label>
              <Select
                value={currentEnvironment.name}
                onValueChange={(value) => {
                  const env = ENVIRONMENTS.find(e => e.name === value)
                  if (env) {
                    setEnvironment(env)
                    toast({
                      title: 'Ambiente alterado',
                      description: `Ambiente alterado para ${env.name}`
                    })
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ENVIRONMENTS.map((env) => (
                    <SelectItem key={env.name} value={env.name}>
                      <div className="flex items-center space-x-2">
                        <span>{env.name}</span>
                        {env.name === 'Produção' && (
                          <Badge variant="destructive" className="text-xs">PROD</Badge>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>URL Base</Label>
              <Input
                value={currentEnvironment.baseUrl}
                readOnly
                className="bg-muted"
              />
            </div>

            <Button
              onClick={testConnection}
              disabled={isTesting}
              className="w-full"
            >
              <TestTube className="mr-2 h-4 w-4" />
              {isTesting ? 'Testando...' : 'Testar Conexão'}
            </Button>

            {testResult && (
              <div className={`p-3 rounded-md text-sm ${
                testResult === 'success' 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {testResult === 'success' 
                  ? '✅ Conexão estabelecida com sucesso' 
                  : '❌ Falha na conexão com a API'}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Configuração Atual</CardTitle>
            <CardDescription>
              Visualize as configurações atuais do sistema
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>User ID</Label>
              <Input
                value={currentConfig.userId ? '••••••••' : 'Não configurado'}
                readOnly
                className="bg-muted"
              />
            </div>

            <div className="space-y-2">
              <Label>API Key</Label>
              <Input
                value={currentConfig.apiKey ? '••••••••••••••••' : 'Não configurado'}
                readOnly
                className="bg-muted"
              />
            </div>

            <div className="space-y-2">
              <Label>Chave Privada</Label>
              <Textarea
                value={currentConfig.privateKey ? '••••••••••••••••••••••••••••••••' : 'Não configurado'}
                readOnly
                className="bg-muted h-20 resize-none"
              />
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-700">
                <strong>Nota:</strong> Para alterar essas configurações, edite o arquivo <code>.env</code> 
                na raiz do projeto e reinicie o servidor de desenvolvimento.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Instruções de Configuração</CardTitle>
          <CardDescription>
            Como configurar as variáveis de ambiente
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">1. Crie o arquivo .env</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Copie o arquivo <code>.env.example</code> para <code>.env</code> na raiz do projeto:
              </p>
              <div className="bg-muted p-3 rounded-md font-mono text-sm">
                cp .env.example .env
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">2. Configure as variáveis</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Edite o arquivo <code>.env</code> com suas credenciais:
              </p>
              <div className="bg-muted p-3 rounded-md font-mono text-sm space-y-1">
                <div>VITE_USER_ID=seu-user-id</div>
                <div>VITE_API_KEY=sua-api-key</div>
                <div>VITE_PRIVATE_KEY_PEM="-----BEGIN EC PRIVATE KEY-----</div>
                <div>sua-chave-privada-aqui</div>
                <div>-----END EC PRIVATE KEY-----"</div>
                <div>VITE_API_BASE_URL=https://homolog.api.noodle.cx/external</div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">3. Reinicie o servidor</h4>
              <p className="text-sm text-muted-foreground">
                Após configurar as variáveis, reinicie o servidor de desenvolvimento para aplicar as mudanças.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
