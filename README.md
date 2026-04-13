# Promo Pronta

Micro-SaaS web responsivo para transformar dados simples de um produto em anuncios prontos para WhatsApp, Instagram, TikTok, Telegram e canais de oferta. O MVP foi desenhado para monetizacao rapida com custo inicial proximo de R$0,00, sem API paga e sem gateway no primeiro momento.

## Posicionamento recomendado

- Nome final: `Promo Pronta`
- Slogan: `Seu produto entra. Seu anuncio sai pronto para vender.`
- Dominio principal sugerido: `vendaminutos.com.br`
- Dominios alternativos: `promopronta.com.br` e `copydeoferta.com.br`

## Arquitetura ideal do MVP

- `Next.js + TypeScript + Tailwind CSS` para landing, gerador, ativacao premium e admin.
- `App Router` para organizacao simples das paginas.
- `localStorage` como persistencia local do MVP:
  - perfil do usuario local
  - historico
  - favoritos
  - codigos premium
  - configuracoes de planos
- Geracao de anuncios 100% local via regras internas e templates dinamicos.
- Painel admin protegido por senha simples com `ADMIN_PASSWORD`.
- Fluxo premium manual:
  - usuario paga via Pix
  - admin gera codigo
  - usuario ativa o premium na tela de desbloqueio

## Funcionalidades por prioridade

### Prioridade 1

- Landing page responsiva com CTA forte
- Gerador com poucos campos
- Geracao de 8 formatos de anuncio
- Calculo de economia e percentual de desconto
- Copiar individualmente e copiar tudo
- Plano gratis com limite diario
- Tela de ativacao premium por codigo

### Prioridade 2

- Historico local
- Favoritos
- Regenerar variacoes
- Exportacao TXT
- Painel admin local para codigos e plano

### Prioridade 3

- Ajuste de textos comerciais e limite gratis pelo admin
- Guia de lancamento e monetizacao
- Branding inicial, SEO basico e sugestoes de divulgacao

## Estrutura de pastas

```text
src/
  app/
    admin/
    ativar-premium/
    gerador/
    guia-de-lancamento/
    globals.css
    layout.tsx
    not-found.tsx
    page.tsx
  components/
    admin/
    generator/
    landing/
    premium/
    footer.tsx
    header.tsx
    ui.tsx
  lib/
    admin-auth.ts
    branding.ts
    defaults.ts
    generator.ts
    marketing.ts
    storage.ts
    types.ts
```

## O que o MVP entrega

- Pagina inicial moderna, limpa e focada em conversao
- Gerador com:
  - nome do produto
  - categoria
  - preco antigo
  - preco atual
  - link
  - plataforma
  - publico-alvo
  - tom do anuncio
  - emoji sim/nao
- Saidas geradas:
  - WhatsApp
  - Instagram
  - TikTok
  - Telegram
  - titulo
  - CTA
  - hashtags
  - versao sem exagero
- Admin simples para:
  - gerar codigos premium
  - ativar/desativar codigos
  - alternar premium do usuario local
  - editar limite gratis e textos do plano

## Como rodar localmente

### 1. Instale as dependencias

Use `npm.cmd` no PowerShell do Windows:

```bash
npm.cmd install
```

Se houver restricao de cache no ambiente, use:

```bash
npm.cmd --cache .npm-cache install
```

### 2. Configure o ambiente

Copie `.env.example` para `.env.local` e ajuste se quiser:

```env
NEXT_PUBLIC_APP_NAME=Promo Pronta
NEXT_PUBLIC_PREMIUM_PRICE=9,90
ADMIN_PASSWORD=admin123
```

### 3. Rode o projeto

```bash
npm.cmd run dev
```

Se o modo dev travar no seu ambiente Windows, rode o fluxo de producao local:

```bash
npm.cmd run build
npm.cmd start
```

Abra `http://localhost:3000`.

## Deploy gratis sugerido

### Melhor opcao para MVP

- Vercel

### Passo a passo rapido

1. Suba o projeto para GitHub.
2. Importe na Vercel.
3. Configure as variaveis:
   - `NEXT_PUBLIC_APP_NAME`
   - `NEXT_PUBLIC_PREMIUM_PRICE`
   - `ADMIN_PASSWORD`
4. Faca o deploy.

Guia rapido adicional: `DEPLOY.md`

### Custo inicial

- Hospedagem: R$0,00 no plano gratis da Vercel
- Operacao: R$0,00 no MVP, pois nao ha API paga nem banco obrigatorio

## Como personalizar nome, preco e textos

- Nome do app: `NEXT_PUBLIC_APP_NAME`
- Preco sugerido do premium: `NEXT_PUBLIC_PREMIUM_PRICE`
- Senha do admin: `ADMIN_PASSWORD`
- Branding e sugestoes comerciais: `src/lib/branding.ts`
- Ideias de divulgacao e ofertas: `src/lib/marketing.ts`
- Textos e limite padrao do plano: `src/lib/defaults.ts`

## Dados mockados para demonstracao

- Produto demo inicial: `src/lib/defaults.ts`
- Codigo premium demo inicial: `TURBO-PIX-2026`

## Limitacoes intencionais do MVP

- Persistencia apenas local no navegador
- Usuarios sao simulados localmente
- Codigos premium sao armazenados localmente
- Nao existe cobranca automatica ainda

Isso e proposital para reduzir custo, tempo e complexidade na validacao inicial.

## Evolucao recomendada apos validacao

- Migrar persistencia para Supabase
- Adicionar autenticacao simples
- Integrar checkout Pix ou assinatura
- Criar biblioteca maior de templates por nicho
- Liberar historico em nuvem e multiplos dispositivos

## Estrategia comercial incluida

Veja tambem:

- `docs/launch-playbook.md`
- rota `/guia-de-lancamento`

## Licenca

Uso livre para MVP e personalizacao.
