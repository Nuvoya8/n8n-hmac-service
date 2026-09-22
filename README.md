# n8n-hmac-service

Service HTTP interne utilisé par n8n pour calculer les signatures HMAC des messages.

## Configuration

- `PORT` : port d'écoute, `3010` par défaut.
- `HMAC_BODY_LIMIT` : taille maximale du corps JSON, `10mb` par défaut.

La limite doit couvrir le message complet signé, qui peut contenir le dossier d'audit
et les prompts résolus. Une requête dépassant cette limite reçoit une réponse HTTP 413.
