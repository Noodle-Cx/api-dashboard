# Noodle External API Dashboard

Dashboard web completo para gerenciar a API Externa da Noodle, incluindo funcionalidades para cadastrar e gerenciar splits, contatos, validações, QR codes PIX, e todas as funcionalidades oferecidas pela API externa.

## 🚀 Funcionalidades

- **Dashboard Principal**: Visão geral das operações com estatísticas de splits e contatos
- **Gerenciamento de Splits**: Criar, listar, visualizar detalhes e efetuar pagamentos de lotes
- **Gerenciamento de Contatos**: Cadastrar, listar, editar e excluir contatos
- **Contas Bancárias**: Gerenciar contas bancárias dos contatos
- **Comprovantes**: Baixar comprovantes de pagamento
- **Validação de NF**: Upload e validação de arquivos PDF de notas fiscais
- **Validação de Conta**: Validação de contas bancárias e chaves PIX com transferência de 1 centavo
- **QR Codes PIX**: Geração de QR codes PIX dinâmicos e estáticos
- **Instituições Financeiras**: Listagem e busca de bancos e instituições financeiras
- **Webhooks**: Gerenciamento de URLs de webhook para notificações de eventos
- **Configurações**: Testar conexão e gerenciar configurações da API
- **Seletor de Ambiente**: Alternar entre produção e homologação
- **Autenticação JWT**: Sistema completo de autenticação com assinatura de chave privada

## 🛠️ Tecnologias Utilizadas

- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes de interface
- **React Query** para gerenciamento de estado e cache
- **React Router** para navegação
- **Axios** para requisições HTTP
- **Crypto-JS** para criptografia JWT
- **Lucide React** para ícones

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Credenciais válidas da API Externa da Noodle

## ⚙️ Configuração

### 1. Clone o repositório

```bash
git clone https://github.com/Noodle-Cx/api-dashboard.git
cd api-dashboard
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

#### Para Desenvolvimento Local:

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais de desenvolvimento/homologação.

#### Para Produção:

Use o arquivo de exemplo específico para produção:

```bash
cp .env.production.example .env
```

Edite o arquivo `.env` com suas credenciais de produção.

#### Para Homologação:

Use o arquivo de exemplo específico para homologação:

```bash
cp .env.homolog.example .env
```

Edite o arquivo `.env` com suas credenciais de homologação.

#### Estrutura das Variáveis:

```env
# Configuração da API
VITE_USER_ID=seu-user-id
VITE_API_KEY=sua-api-key
VITE_PRIVATE_KEY_PEM="-----BEGIN EC PRIVATE KEY-----
sua-chave-privada-aqui
-----END EC PRIVATE KEY-----"

# URLs dos ambientes
# Para homologação:
VITE_API_BASE_URL=https://homolog.api.noodle.cx/external

# Para produção:
# VITE_API_BASE_URL=https://api.noodle.cx/external
```

### 4. Obtenha suas credenciais

Para obter as credenciais necessárias:

1. **USER_ID**: Seu identificador único de usuário na API
2. **API_KEY**: Sua chave de API fornecida pela Noodle
3. **PRIVATE_KEY_PEM**: Sua chave privada EC em formato PEM para assinatura JWT

⚠️ **Importante**: Mantenha suas credenciais seguras e nunca as compartilhe ou commite no repositório.

## 🚀 Executando o Projeto

### Desenvolvimento

```bash
npm run dev
```

O dashboard estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`

### Preview da Build

```bash
npm run preview
```

## 🌐 Ambientes

O dashboard suporta dois ambientes:

- **Homologação**: `https://homolog.api.noodle.cx/external`
- **Produção**: `https://api.noodle.cx/external`

Você pode alternar entre os ambientes usando o seletor no cabeçalho da aplicação ou configurando a variável `VITE_API_BASE_URL`.

## 📚 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes shadcn/ui
│   └── layout/         # Componentes de layout
├── context/            # Contextos React
├── hooks/              # Hooks customizados
├── lib/                # Utilitários e configurações
├── pages/              # Páginas da aplicação
├── services/           # Serviços de API e autenticação
└── types/              # Definições de tipos TypeScript
```

## 🔐 Autenticação

O dashboard implementa autenticação JWT com assinatura ES256 usando chave privada. O sistema:

1. Gera um hash MD5 do corpo da requisição
2. Cria um timestamp UTC no formato ISO
3. Assina o payload com a chave privada EC
4. Adiciona os headers de autorização automaticamente

## 📖 Uso

### Dashboard Principal
- Visualize estatísticas gerais de splits e contatos
- Acesse rapidamente splits e contatos recentes

### Gerenciamento de Splits
- **Criar Split**: Clique em "Novo Split" e preencha os dados do lote
- **Listar Splits**: Visualize todos os splits com filtros por status
- **Detalhes**: Clique em um split para ver informações detalhadas
- **Pagamento**: Use o botão "Pagar" para efetuar pagamentos

### Gerenciamento de Contatos
- **Criar Contato**: Clique em "Novo Contato" e preencha os dados
- **Editar Email**: Clique no ícone de edição para alterar o email
- **Excluir**: Use o botão de lixeira para remover contatos
- **Validação**: CPF/CNPJ são validados automaticamente

### Validação de Nota Fiscal
- **Upload de PDF**: Faça upload de arquivos PDF de notas fiscais
- **Validação de Campos**: Valide dados como valor total, fornecedor, número da NF
- **Resultados Detalhados**: Visualize resultados por campo com pontuação de confiança

### Validação de Conta Bancária
- **Dados Bancários**: Valide contas bancárias tradicionais
- **Chaves PIX**: Valide diferentes tipos de chaves PIX
- **Transferência de Teste**: Validação através de transferência PIX de 1 centavo
- **Verificação de Propriedade**: Confirme a propriedade da conta

### QR Codes PIX
- **Geração Dinâmica**: Crie QR codes PIX dinâmicos
- **Dados Personalizados**: Adicione dados adicionais aos pagamentos
- **Download e Cópia**: Baixe imagens ou copie códigos Base64
- **Visualização**: Pré-visualize QR codes gerados

### Instituições Financeiras
- **Listagem Completa**: Visualize todos os bancos disponíveis
- **Busca Avançada**: Pesquise por nome, código COMPE ou ISPB
- **Informações Detalhadas**: Veja dados completos das instituições

### Webhooks
- **Configuração de URLs**: Configure endpoints para receber notificações
- **Seleção de Eventos**: Escolha quais eventos deseja monitorar
- **Teste de Webhooks**: Teste conectividade com seus endpoints
- **Gerenciamento**: Ative/desative webhooks conforme necessário

### Comprovantes
- Visualize splits pagos
- Baixe comprovantes de pagamento em PDF

### Configurações
- Teste a conexão com a API
- Visualize configurações atuais
- Alterne entre ambientes

## 🐛 Solução de Problemas

### Erro de Autenticação
- Verifique se as credenciais estão corretas no arquivo `.env`
- Certifique-se de que a chave privada está no formato PEM correto
- Confirme se o USER_ID e API_KEY são válidos

### Erro de Conexão
- Verifique sua conexão com a internet
- Confirme se a URL da API está correta
- Teste a conectividade usando a página de Configurações

### Build Falha
- Execute `npm install` para garantir que todas as dependências estão instaladas
- Verifique se não há erros de TypeScript
- Confirme se todas as variáveis de ambiente estão definidas

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é propriedade da Noodle e está sujeito aos termos de uso da empresa.

## 📞 Suporte

Para suporte técnico ou dúvidas sobre a API Externa da Noodle, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ pela equipe Noodle**
