# GuiTech Digital

![Next.js 16.4.5](https://img.shields.io/badge/Next.js-16.4.5-000000?logo=next.js&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?logo=tailwindcss&logoColor=white)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify&logoColor=white)

**Tecnologia, conhecimento e soluções para você.**

Plataforma profissional da GuiTech Digital para apresentar serviços de tecnologia, consultar valores de referência, solicitar orçamentos e conhecer cursos digitais.

[Abrir o site](https://guitech.netlify.app) ·
[GitHub](https://github.com/guilhermecmatos-source) ·
[WhatsApp: (63) 99269-7293](https://wa.me/5563992697293)

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Executar localmente](#executar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Comandos disponíveis](#comandos-disponíveis)
- [Deploy na Netlify](#deploy-na-netlify)
- [Privacidade, segurança e afiliados](#privacidade-segurança-e-afiliados)
- [Configurações externas](#configurações-externas)

## Sobre o projeto

A GuiTech Digital reúne serviços de informática, desenvolvimento web, suporte técnico e cursos digitais em uma experiência responsiva, com identidade visual escura em azul-marinho, azul e ciano.

O objetivo da plataforma é ajudar visitantes a entender as opções de atendimento, escolher um serviço, iniciar um pedido de orçamento com as informações certas e acessar os cursos divulgados pela empresa. O site não inclui conta de usuário, painel administrativo, banco de dados ou checkout próprio.

## Funcionalidades

### Catálogo de serviços

O catálogo está centralizado em `lib/commercial-catalog.ts`. Categorias, descrições, preços de referência e modalidades são mantidos em uma única estrutura:

| Categoria | Serviços e valores de referência |
| --- | --- |
| **Desenvolvimento de Sites** | Landing Page — R$ 250 a R$ 400; Site institucional — R$ 450 a R$ 650; Site empresarial — R$ 650 a R$ 900; Loja virtual — a partir de R$ 900; Manutenção de sites — orçamento personalizado |
| **Manutenção de Computadores** | Formatação e instalação do Windows — R$ 100 a R$ 150; Instalação de programas e drivers — R$ 40 a R$ 60; Otimização do Windows — R$ 60 a R$ 100; Diagnóstico técnico — a partir de R$ 50; Montagem de computadores — a partir de R$ 120 |
| **Redes e Conectividade** | Configuração de roteadores — a partir de R$ 60; Configuração de rede local — a partir de R$ 120; Compartilhamento de impressoras e arquivos — a partir de R$ 70; Cabeamento estruturado — orçamento personalizado |
| **Suporte Técnico** | Suporte remoto — a partir de R$ 40; Instalação e configuração de softwares — a partir de R$ 40; Resolução de problemas no Windows — a partir de R$ 50; Consultoria técnica — orçamento personalizado |

Os valores são referências comerciais iniciais. Escopo, disponibilidade e preço final são confirmados após avaliar cada necessidade.

### Painel e solicitação de orçamento

Na página [Serviços e preços](https://guitech.netlify.app/servicos), o visitante pode filtrar o painel por categoria e escolher um serviço. O botão **Solicitar orçamento** abre o formulário existente com categoria e serviço preenchidos.

O formulário solicita nome, WhatsApp ou telefone, categoria, serviço e descrição; o e-mail e a preferência de modalidade são opcionais. A API valida os dados novamente no servidor e encaminha o pedido pelo Resend. A confirmação de envio só é exibida após a API aceitar a solicitação; falhas de configuração ou entrega são comunicadas como erro.

O endpoint `app/api/orcamento/route.ts` mantém validação de origem, limite do corpo, validação de campos, honeypot e tratamento seguro de erros. A Edge Function `netlify/edge-functions/orcamento-rate-limit.ts` declara o limite de duas solicitações por 180 segundos, agregado por IP e domínio. A aplicação não mantém banco próprio de pedidos.

### WhatsApp

O número oficial é **(63) 99269-7293**. Os botões de contato usam o link direto [wa.me/5563992697293](https://wa.me/5563992697293); os cards do catálogo podem incluir uma mensagem pré-preenchida com o serviço selecionado.

### Cursos digitais

| Curso | Categoria | Link |
| --- | --- | --- |
| Conheça Sua Bíblia de Capa a Capa | Fé e Conhecimento Bíblico | [Acessar na Hotmart](https://go.hotmart.com/Q108877176A) |
| Informática Rápida | Informática e Tecnologia | [Acessar na Hotmart](https://go.hotmart.com/H108877209S) |

Os cursos são apresentados com ilustrações SVG locais. A disponibilidade, as condições e as informações detalhadas são mostradas pela plataforma Hotmart; o site não atribui avaliações, duração ou resultados não informados.

### Outras páginas

- Página inicial com apresentação da GuiTech Digital e caminhos para serviços, orçamento e cursos.
- Página para soluções empresariais.
- Página de portfólio preparada para projetos reais, sem depoimentos ou clientes fictícios.
- Aviso de privacidade, sitemap, robots.txt e metadados para as páginas públicas.
- Navegação semântica, link para pular ao conteúdo, estados de foco e respeito à preferência por movimento reduzido.

## Tecnologias

- **Next.js 16.4.5** com App Router e Route Handlers.
- **React 19** e **TypeScript**.
- **Tailwind CSS 3** e **PostCSS**.
- **ESLint 9** com `eslint-config-next`.
- **Netlify OpenNext adapter** para deploy Next.js e Netlify Edge Functions para rate limiting.
- **Resend API** para o envio de solicitações de orçamento.
- **Node.js** e **npm**.

## Estrutura do projeto

```text
app/
  api/orcamento/route.ts       # Endpoint de envio do formulário
  cursos/                      # Catálogo de cursos
  empresas/                    # Soluções para empresas
  orcamento/                   # Formulário de orçamento
  portfolio/                   # Apresentação de portfólio
  privacidade/                 # Aviso de privacidade
  servicos/                    # Serviços e Painel de Orçamentos
  globals.css                  # Estilos globais e responsividade
components/
  budget-form.tsx              # Formulário reutilizado
  budget-panel.tsx             # Filtros e cards de serviços
  course-artwork.tsx           # Ilustrações SVG locais
  course-card.tsx              # Card reutilizável de curso
  site-header.tsx              # Navegação principal
  site-footer.tsx              # Rodapé e contatos
lib/
  commercial-catalog.ts        # Serviços, preços e cursos
  site-origin.ts               # Origem canônica e URL pública
  site.ts                      # Identidade e WhatsApp
netlify/
  edge-functions/
    orcamento-rate-limit.ts    # Limite de solicitações
.env.example                   # Modelo sem credenciais
next.config.ts
package.json
package-lock.json
```

## Executar localmente

Requisitos: Node.js **22.12 ou superior** (Next.js 16.4.5 requer Node.js 20.9+) e npm.

```bash
npm ci
```

Crie o arquivo local de configuração a partir do modelo:

```powershell
Copy-Item .env.example .env.local
```

No macOS/Linux, use `cp .env.example .env.local`. Preencha os valores locais necessários em `.env.local` e inicie o servidor:

```bash
npm run dev
```

Abra <http://localhost:3000>.

## Variáveis de ambiente

| Variável | Uso | Exposição |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número internacional do WhatsApp, somente dígitos. O valor oficial já é usado como padrão. | Pública |
| `SITE_ORIGIN` | Origem canônica do site, por exemplo `http://localhost:3000` localmente. | Não é segredo |
| `RESEND_API_KEY` | Chave usada pela API para enviar e-mails. | **Secreta; somente no servidor** |
| `ORCAMENTO_EMAIL_DESTINO` | Endereço que recebe os pedidos. | Somente no servidor |
| `ORCAMENTO_EMAIL_ORIGEM` | Remetente autorizado no Resend. | Somente no servidor |

`URL` é uma variável fornecida pela Netlify e é usada como alternativa para a origem pública quando `SITE_ORIGIN` não está definida. Para um deploy preview, configure `SITE_ORIGIN` com a origem exata do preview se a origem padrão da Netlify não corresponder ao endereço que os visitantes estão usando; a API não confia em cabeçalhos de host encaminhados pelo cliente.

O arquivo `.env.example` contém valores vazios para as configurações de e-mail. Nunca coloque chaves, credenciais ou valores reais em arquivos versionados. `.env.local` é ignorado pelo Git.

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Executa o ESLint. |
| `npm run typecheck` | Executa a verificação de tipos TypeScript. |
| `npm run build` | Gera a build de produção do Next.js. |
| `npm run start` | Inicia localmente a build de produção já gerada. |

O `package.json` não define um script `npm test`.

## Deploy na Netlify

A Netlify oferece suporte ao App Router e às Route Handlers do Next.js por meio do OpenNext adapter. Conecte o repositório ao site Netlify e mantenha a detecção automática do framework/adaptador. Este repositório não contém `netlify.toml` com comandos ou diretórios de build personalizados.

1. Use uma versão Node.js compatível com Next.js 16 (recomendado: Node.js 22).
2. Use `npm run build` como comando de build.
3. Configure as variáveis de ambiente de produção e, quando aplicável, de deploy previews. Segredos devem ficar apenas no ambiente de execução do servidor.
4. Confirme nos logs do deploy que o adaptador identificou o projeto e a Edge Function.
5. Valide o formulário em um deploy preview. A regra de rate limiting configurada no código deve ser confirmada na infraestrutura Netlify; a configuração local, por si só, não comprova que o provedor a aplicou.
6. Teste o fluxo de envio de forma controlada depois que o remetente e o destinatário estiverem autorizados no Resend.

## Privacidade, segurança e afiliados

- A API valida a origem, o tamanho do corpo, os campos, a categoria/serviço selecionados e o honeypot. Ela não registra o conteúdo do pedido nem grava dados em banco próprio.
- A chave Resend não é enviada ao navegador. A resposta só indica sucesso após uma resposta bem-sucedida do Resend.
- A página `/privacidade` é um aviso operacional e deve ser revisada com as informações reais da empresa antes de receber solicitações.
- Alguns links dos cursos são links de afiliado. Se uma compra elegível ocorrer por esses links, a GuiTech Digital poderá receber comissão; as condições do curso são determinadas pela Hotmart.

## Configurações externas

- **Resend:** configure `RESEND_API_KEY`, `ORCAMENTO_EMAIL_DESTINO` e `ORCAMENTO_EMAIL_ORIGEM`. O remetente precisa ser aceito pelo Resend. `onboarding@resend.dev` é limitado a testes e não substitui a verificação de um domínio de envio próprio para uso em produção; confira as regras atuais da conta antes de testar.
- **Netlify:** variáveis alteradas no painel só ficam disponíveis após novo deploy. Confira os escopos de runtime disponíveis para as funções e valide o rate limiting no deploy publicado.
- **Privacidade e identidade comercial:** complete e revise o aviso de privacidade e confirme domínio e metadados antes da divulgação.

Consulte também [o site público](https://guitech.netlify.app) e o [perfil GitHub](https://github.com/guilhermecmatos-source).
