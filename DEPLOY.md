# Deploy na Vercel

## Stack

- Framework: `Next.js`
- Hospedagem recomendada: `Vercel`
- Custo inicial estimado: `R$0,00`

## Antes de publicar

1. Confirme o nome final exibido na interface.
2. Configure o dominio principal `vendaminutos.com.br`.
3. Revise a senha do admin em producao.
4. Revise o preco do Premium.

## Variaveis de ambiente

Cadastre estas variaveis na Vercel:

```env
NEXT_PUBLIC_APP_NAME=Promo Pronta
NEXT_PUBLIC_PREMIUM_PRICE=9,90
ADMIN_PASSWORD=troque-esta-senha
```

## Passo a passo

1. Crie um repositorio no GitHub e envie o projeto.
2. Entre em `https://vercel.com`.
3. Clique em `Add New Project`.
4. Importe o repositorio.
5. A Vercel deve detectar `Next.js` automaticamente.
6. Adicione as variaveis de ambiente.
7. Clique em `Deploy`.

## Dominio customizado

Depois do deploy:

1. Abra o projeto na Vercel.
2. Entre em `Settings > Domains`.
3. Adicione `vendaminutos.com.br`.
4. Adicione tambem `www.vendaminutos.com.br` se quiser.
5. Configure os registros DNS no provedor do dominio conforme a Vercel pedir.

## Revisao final de lancamento

- Landing abre corretamente
- Gerador produz as 8 saidas
- Ativacao premium funciona com codigo
- Admin abre com senha customizada
- Metadata e dominio estao alinhados
- Plano Premium mostra o preco correto

## Observacao importante

Este MVP usa `localStorage`, entao dados de historico, favoritos e codigos premium ficam locais no navegador. Isso e bom para validar rapido, mas nao substitui backend quando voce quiser operacao multiusuario real.
