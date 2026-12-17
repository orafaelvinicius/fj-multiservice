# FJ Multiservice — Refrigeração & Elétrica

Landing page estática de alta conversão para a **FJ Multiservice** (atendimento **Residencial e Industrial** em Refrigeração, Climatização e Elétrica), construída com **Vite + React + TypeScript + Tailwind CSS + Lucide Icons**.

---

## 1. Como rodar localmente

Pré-requisitos: **Node.js 18+** e **npm**.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Verificar tipagem TypeScript
npx tsc --noEmit

# Gerar build de produção (pasta dist/)
npm run build
```

---

## 2. Como atualizar WhatsApp, cidade, bairros e horários

Todos os dados mutáveis da empresa ficam centralizados em um único arquivo:

[`src/config/company.json`](src/config/company.json)

Campos principais:
- `contact.whatsappDigits`: número do WhatsApp **somente dígitos** com DDI `55` + DDD (ex.: `"5511999999999"`).
- `contact.whatsappDisplay` e `contact.phoneDisplay`: números formatados exibidos nos cards, botões e rodapé.
- `contact.email`, `contact.instagramHandle` e `contact.instagramUrl`.
- `location.city`, `location.state`, `location.serviceAreaSummary`, `location.neighborhoods` e `location.industrialAreas`.
- `businessHours.schedule` e `businessHours.emergencyNote`.
- `whatsappMessages`: mensagens padrão preenchidas automaticamente ao clicar nos botões de WhatsApp.

### Atualizando direto pelo navegador (GitHub + Vercel)

Se o repositório já estiver conectado à Vercel:
1. Abra o repositório no GitHub e navegue até `src/config/company.json`.
2. Clique no ícone de lápis (**Edit this file**).
3. Altere os dados desejados mantendo as aspas e vírgulas do JSON válidas.
4. Clique em **Commit changes...** na branch principal (`main`).
5. A Vercel detecta o commit e publica a nova versão automaticamente em ~1 minuto.

---

## 3. Como subir no GitHub e publicar gratuitamente na Vercel

### Subindo para o GitHub

Dentro da pasta `fj-multiservice/`:

```bash
git remote add origin https://github.com/SEU_USUARIO/fj-multiservice.git
git branch -M main
git push -u origin main
```

### Publicando na Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login com sua conta do GitHub.
2. Clique em **Add New... → Project** e selecione o repositório `fj-multiservice`.
3. Confirme as configurações de build:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**. O arquivo `vercel.json` já inclui rewrite SPA, headers de segurança e cache otimizado para `/assets/*` e `/images/*`.

---

## 4. Como trocar as imagens

Todas as imagens locais estão em `public/images/` e foram migradas diretamente do export do Stitch (nenhuma imagem externa pendente):

- `public/images/logo-fj.png` — Logo da FJ Multiservice (cabeçalho, rodapé e favicon)
- `public/images/hero-bg.png` — Imagem de fundo da seção principal (Hero)
- `public/images/servico-refrigeracao.png` — Foto do card de Refrigeração & Climatização
- `public/images/servico-eletrica.png` — Foto do card de Elétrica Residencial & Industrial

Para substituir qualquer imagem, basta salvar o novo arquivo em `public/images/` mantendo o mesmo nome e extensão (ou atualizar o caminho em `src/data/services.ts` / componentes).
