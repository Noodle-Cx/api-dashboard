# API Dashboard - Noodle

## 📋 Sobre o Projeto

O **API Dashboard** é uma ferramenta desenvolvida para auxiliar **clientes da Noodle** que estão integrando via API e devem seguir nossa documentação oficial em [developer.noodle.cx](http://developer.noodle.cx).

### 🎯 Propósito

Este dashboard foi criado especificamente para:
- **Clientes Noodle** com conta ativa que desejam integrar via API
- **Testes e desenvolvimento** de integrações com a API Externa da Noodle
- **Demonstração** das funcionalidades disponíveis na API

### ⚠️ Importante - Uso Interno

**Este dashboard é destinado exclusivamente para uso interno e testes. NÃO deve ser publicado aberto na internet.**

Se nosso cliente desejar publicar seu próprio dashboard, ele **precisa implementar autenticação e controle de acesso próprios** para garantir a segurança dos dados.

## 🚀 Funcionalidades Principais

- **Gerenciamento de Splits**: Criar e gerenciar lotes de pagamento
- **Validação de Documentos**: Upload e validação de Notas Fiscais (PDF)
- **Validação de Contas**: Verificação de contas bancárias e chaves PIX
- **QR Codes PIX**: Geração de códigos PIX dinâmicos e estáticos
- **Webhooks**: Configuração de notificações em tempo real
- **Gestão de Contatos**: Cadastro e gerenciamento de beneficiários
- **Relatórios**: Comprovantes e extratos de pagamentos

## 📸 Interface do Dashboard

O dashboard oferece uma interface intuitiva e moderna para gerenciar todas as funcionalidades da API Externa da Noodle:

### Tela Principal
![Dashboard Principal](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/dashboard-home.png)
*Visão geral com estatísticas e acesso rápido às funcionalidades principais*

### Gerenciamento de Splits
![Lista de Splits](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/splits-list.png)
*Interface para criar e gerenciar lotes de pagamento*

### Gestão de Contatos
![Lista de Contatos](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/contacts-list.png)
*Cadastro e gerenciamento de beneficiários*

### Validação de Documentos
![Validação de Nota Fiscal](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/nf-validation.png)
*Upload e validação de Notas Fiscais em PDF*

### Validação de Contas Bancárias
![Validação de Conta](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/account-validation.png)
*Verificação de contas bancárias e chaves PIX*

### Geração de QR Codes PIX
![Gerador de QR Codes](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/qr-codes-generator.png)
*Criação de códigos PIX dinâmicos e estáticos*

### Configuração de Webhooks
![Configuração de Webhooks](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/webhooks-config.png)
*Setup de notificações em tempo real*

### Consulta de Instituições Financeiras
![Instituições Financeiras](https://raw.githubusercontent.com/Noodle-Cx/api-docs/main/images/dashboard/financial-institutions.png)
*Base de dados de bancos e instituições financeiras*

## 🔑 Como Obter Acesso

Para utilizar este dashboard e a API da Noodle, você precisa:

1. **Ter uma conta Noodle ativa** (Pessoa Jurídica)
2. **Solicitar credenciais de API** através do email: **[api@noodle.cx](mailto:api@noodle.cx)**
3. **Seguir a documentação** completa em: **[developer.noodle.cx](http://developer.noodle.cx)**

### 📧 Contato para Credenciais

**Email**: [api@noodle.cx](mailto:api@noodle.cx)

Inclua em sua solicitação:
- Nome da empresa
- CNPJ
- Descrição do projeto de integração
- Ambiente desejado (homologação/produção)

## 🌐 Ambientes Disponíveis

- **Homologação**: `https://homolog.api.noodle.cx/external`
- **Produção**: `https://production.api.noodle.cx/external`

## 🔐 Autenticação

A API utiliza **autenticação JWT com assinatura ES256** e chaves assimétricas para máxima segurança. Cada requisição é protegida por uma assinatura única gerada com sua chave privada.

Para detalhes completos sobre autenticação, consulte: [developer.noodle.cx/authentication](http://developer.noodle.cx/authentication)

## 📚 Documentação Completa

Para informações detalhadas sobre:
- **Endpoints da API**
- **Exemplos de código**
- **Webhooks e eventos**
- **Guias de integração**

Acesse nossa documentação oficial: **[developer.noodle.cx](http://developer.noodle.cx)**

## 🛠️ Configuração Técnica

Para desenvolvedores que precisam configurar e executar este dashboard localmente, consulte o arquivo **[README-TECHNICAL.md](./README-TECHNICAL.md)** que contém:

- Instruções de instalação
- Configuração de ambiente
- Estrutura do projeto
- Guias de desenvolvimento
- Solução de problemas

## 📞 Suporte

- **API e Integrações**: [api@noodle.cx](mailto:api@noodle.cx)
- **Documentação**: [developer.noodle.cx](http://developer.noodle.cx)
- **Suporte Geral**: [hey@noodle.cx](mailto:hey@noodle.cx)

---

**Desenvolvido com ❤️ pela equipe Noodle**
