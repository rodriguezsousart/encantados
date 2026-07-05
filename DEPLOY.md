# Guia de Deploy — Encantados

## App publicado

**URL:** [https://encantados.vercel.app](https://encantados.vercel.app)

Abra no celular e, se quiser, adicione à tela inicial (PWA).

---

## Logins de teste

**Senha de todos:** `123456`

| Perfil | Email | Senha |
|--------|-------|-------|
| Voluntário | `maria.silva@email.com` | `123456` |
| Doador | `construtora@email.com` | `123456` |
| Beneficiário | `familia.nascimento@email.com` | `123456` |
| Pendente | `bruno.teste@email.com` | `123456` |

---

## Fluxo completo de teste

### 1. Visitante
- Acesse a Home sem login
- Navegue por campanhas, eventos e benefícios
- Toque em **Participar** → aparece o modal *"Faça login para continuar"*

### 2. Cadastro novo
- Home → **Fazer Parte**
- Escolha perfil → preencha o formulário → confirmação
- Status: **PENDENTE**

### 3. Login pendente
- `/login` → `bruno.teste@email.com` / `123456`
- Redireciona para **Aguardando aprovação**
- Não acessa campanhas nem painel

### 4. Login ativo (voluntário)
- `/login` → `maria.silva@email.com` / `123456`
- Acesse **Meu Painel** → **Campanhas** → **Participar**

---

## Observação importante

Os dados são salvos **localmente no navegador** de cada dispositivo. Cadastros e inscrições feitos em um celular não aparecem automaticamente em outro. Para testes colaborativos em grupo, entre em contato com a equipe técnica.

---

## Publicar na Vercel (passo a passo)

1. Crie conta em [vercel.com](https://vercel.com)
2. **Add New Project** → importe o repositório Git (GitHub/GitLab/Bitbucket)
3. Framework: **Vite** (detectado automaticamente)
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Clique em **Deploy**
7. Após publicar, configure o domínio (ex.: `encantados.vercel.app`) em **Settings → Domains**

---

## Mensagem para a instituição (copiar após publicar)

```
Pessoal, o app já tá no ar! 🎉

Acessem pelo celular: https://encantados.vercel.app

Pra testar, usem esses logins (senha de todos: 123456):

👤 Voluntário: maria.silva@email.com
💛 Doador: construtora@email.com
🏠 Beneficiário: familia.nascimento@email.com

Me mandem feedback do que acharam!
```
