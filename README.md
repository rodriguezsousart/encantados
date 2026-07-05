# Encantados — Plataforma de Voluntariado

[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?style=for-the-badge&logo=vercel)](https://encantados.vercel.app)

Plataforma digital do **Instituto Encantados** para conectar voluntários, doadores e famílias da comunidade. O app facilita cadastro, campanhas, benefícios e acompanhamento de ações sociais em Fortaleza/CE.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

---

## Como testar

**Senha padrão para todos os usuários de demonstração:** `123456`

| Perfil | Email | O que testa |
|--------|-------|-------------|
| Voluntário (ativo) | `maria.silva@email.com` | Painel, campanhas, inscrição |
| Doador (ativo) | `construtora@email.com` | Campanhas de arrecadação |
| Beneficiário (ativo) | `familia.nascimento@email.com` | Perfil e benefícios |
| Pendente | `bruno.teste@email.com` | Tela "Aguardando aprovação" |
| Admin | `admin@encantados.org` / `encantados2026` | Painel em `/admin/login` |

Mais detalhes em [SEED_USUARIOS.md](./SEED_USUARIOS.md) e [DEPLOY.md](./DEPLOY.md).

---

## Tecnologias

- **React 19** + **Vite 6**
- **React Router 7** — rotas SPA
- **Zustand** — estado global
- **Tailwind CSS 4** — estilização
- **PWA** (vite-plugin-pwa) — instalável no celular
- **localStorage** — persistência offline (sem backend)
- **date-fns**, **lucide-react**, **react-hot-toast**
- **react-hook-form**, **recharts**, **framer-motion** (áreas admin)

---

## Deploy

Hospedagem recomendada: [Vercel](https://vercel.com). Veja o guia completo em [DEPLOY.md](./DEPLOY.md).

---

## Licença

MIT — projeto open source para fins sociais e comunitários.

---

Desenvolvido com ❤️ por José [sobrenome] para a instituição Encantados.
