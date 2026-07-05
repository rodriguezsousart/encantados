# Logins de teste — Instituto Encantados

O app armazena dados no **localStorage** do navegador (PWA). Na primeira abertura, os usuários e campanhas fictícios são inseridos automaticamente.

**Senha padrão para todos:** `123456`

---

## Como testar cada perfil

### Voluntário (acesso total)
- **Email:** `maria.silva@email.com`
- **Senha:** `123456`
- **O que vê:** Home com campanhas sugeridas, botão Participar, Meu Painel com horas e certificados, inscrição em campanhas.

Outros voluntários ativos: `joao.oliveira@email.com`, `ana.costa@email.com`, `pedro.santos@email.com`, `carla.mendes@email.com`, `lucas.almeida@email.com`, `fernanda.lima@email.com`, `rafael.souza@email.com`

### Doador
- **Email:** `construtora@email.com`
- **Senha:** `123456`
- **O que vê:** Dashboard com histórico de doações, campanhas de arrecadação, notificações (quando ativas).

Outros doadores: `carlos.eduardo@email.com`, `patricia.rocha@email.com`, `instituto@email.com`

### Beneficiário
- **Email:** `familia.nascimento@email.com`
- **Senha:** `123456`
- **O que vê:** Perfil com dados da família, acesso a benefícios e comunidade. Não inscreve em campanhas de voluntariado.

Outros: `familia.oliveira@email.com`, `francisca@email.com`

### Pendente (aguardando aprovação)
- **Email:** `bruno.teste@email.com`
- **Senha:** `123456`
- **O que vê:** Apenas a tela "Aguardando aprovação" após login. Não acessa campanhas, dashboard ou doações.

---

## Visitante (sem login)

- Navega Home, campanhas, eventos, benefícios
- Ao tentar participar de campanha ou ações protegidas: modal **"Faça login para continuar"**
- Botão **Fazer Parte** → fluxo de cadastro em 3 telas

---

## Campanhas fictícias (5)

1. Mutirão de Limpeza — Conjunto Ceará (ativa, 8/20 inscritos)
2. Reforço Escolar Para Crianças (ativa, recorrente sábados)
3. Arrecadação de Alimentos — Julho (ativa, R$ 1.200 / R$ 3.000)
4. Oficina de Artesanato (ativa, 1/3 inscritos)
5. Reforma da Quadra Comunitária (em breve)

---

## Comandos

```bash
npm run seed    # Valida dados e lista logins no terminal
npm run dev     # Abre o app (seed carrega no localStorage ao abrir)
```

---

## Admin (separado)

- **URL:** `/admin/login`
- **Email:** `admin@encantados.org`
- **Senha:** `encantados2026`

---

## Resetar dados de teste

No navegador, abra DevTools → Application → Local Storage → limpe as chaves `encantados_usuarios` e `encantados_campanhas`, depois recarregue a página.
