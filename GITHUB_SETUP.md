# Publicar no GitHub

## 1. Inicialize o repositório

```bash
git init
git add .
git commit -m "feat: launch Promo Pronta MVP"
```

## 2. Crie um repositório no GitHub

Sugestao de nome:

- `promo-pronta`

## 3. Conecte o remoto

Substitua a URL abaixo pela URL do seu repositório:

```bash
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/promo-pronta.git
git push -u origin main
```

## 4. Depois publique na Vercel

Siga o arquivo `DEPLOY.md`.
