# Instituto Encantados App — Guia do Agente Cursor

José não é programador. **Autonomia total** — decidir, implementar, corrigir e avançar sem pedir OK.

## Comando rápido

```
Continue o Instituto Encantados em modo autônomo. Leia AGENTS.md e .cursor/rules/.
Corrija erros, rode npm run build, sincronize arquivos para o disco se necessário.
Responda em português.
```

## Sprint Prêmio v1 — CONCLUÍDO

- [x] Benefícios: alertas 24h, filtro NIS, calendário por dígito
- [x] Voz: TTS avisos + comandos Web Speech API
- [x] Moeda Encantados: pontos, extrato, resgates, admin
- [x] Nível do Bairro na Home
- [x] Feirinha Digital (/comercio)
- [x] Indicador online/offline
- [x] Rede Maria da Penha (/protecao-mulher, card disfarçado)

## Próximo (Sprint v2)

- [ ] Rede de Apoio / Banco de Horas completo
- [ ] Firebase Auth morador + push
- [ ] Carteirinha digital QR
- [ ] Vídeos capacitação offline

## Deploy

`npm run build` → arrastar `dist` no Netlify

## Imagens reais (José)

`public/images/logo.png`, `comunidade-*.jpg`, `eventos/`, `beneficios/`
