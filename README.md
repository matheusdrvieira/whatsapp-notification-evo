# notification-evo

Servico em Bun/Elysia para envio de mensagens pela Evolution API.

## Estrutura

- `src/modules/notification`: controller, DTO, use case e contratos da notificacao
- `src/modules/evo`: integracao com a Evolution API
- `src/shared`: auth, logger e erros compartilhados

## Endpoint

- `GET /health`
- `POST /v1/notifications/evo/send-text`

Header obrigatorio:

```http
x-api-key: <API_KEY>
```

Body:

```json
{
  "phone": "5511999999999",
  "message": "Ola!"
}
```

## Ambiente

Crie um `.env` a partir de `.env.example`.

Variaveis:

- `PORT`
- `API_KEY`
- `EVOLUTION_API_URL` ou `SERVER_URL`
- `EVOLUTION_API_KEY` ou `AUTHENTICATION_API_KEY`
- `EVOLUTION_INSTANCE` ou `EVOLUTION_INSTANCE_NAME`

## Execucao

```bash
bun run dev
```

ou

```bash
bun run start
```
