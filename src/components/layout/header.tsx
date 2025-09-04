import { useApi } from '../../context/api-context'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { ENVIRONMENTS } from '../../types/api'
import { Badge } from '../ui/badge'

export function Header() {
  const { currentEnvironment, setEnvironment } = useApi()

  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold">Noodle External API Dashboard</h1>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Ambiente:</span>
          <Select
            value={currentEnvironment.name}
            onValueChange={(value) => {
              const env = ENVIRONMENTS.find(e => e.name === value)
              if (env) setEnvironment(env)
            }}
          >
            <SelectTrigger className="w-40">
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
      </div>
    </header>
  )
}
