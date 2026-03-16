## 🔐 1. **Connexion initiale**
### ✅ Endpoint
```http
POST http://localhost:8085/api/auth/login
```
### ✅ Headers
```http
Content-Type: application/json
```
### ✅ Body (JSON - Raw)
```json
{
  "username": "monUsername",
  "password": "monMotDePasse"
}
```
### ✅ Résultat attendu (`200 OK`)
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "f2a13c50-6b8f-42ac-9c9d-123456789abc",
  "username": "monUsername",
  "role": "USER"
}
```
📝 **Copie bien le `refreshToken` pour l’étape suivante.**
---
## 🔄 2. **Renouveler l'accessToken via le Refresh Token**
### ✅ Endpoint
```http
POST http://localhost:8085/api/auth/refresh-token
```
### ✅ Headers
```http
Content-Type: application/json
```
### ✅ Body (JSON)
```json
{
  "refreshToken": "f2a13c50-6b8f-42ac-9c9d-123456789abc"
}
```
### ✅ Réponse attendue (`200 OK`)

```json
{
  "accessToken": "nouveau_token_jwt_valide..."
}
```
Ce `accessToken` peut être utilisé ensuite dans l’en-tête `Authorization` :
```http
Authorization: Bearer nouveau_token_jwt_valide
```
---
## ❌ 3. **Déconnexion**
### ✅ Endpoint
```http
POST http://localhost:8085/api/auth/logout
```
### ✅ Headers
```http
Content-Type: application/json
```
### ✅ Body (JSON)
```json
{
  "refreshToken": "f2a13c50-6b8f-42ac-9c9d-123456789abc"
}
```
### ✅ Résultat attendu
```json
"Déconnecté avec succès."
```
💥 Une fois ce token supprimé, si tu tentes à nouveau un `refresh-token` avec ce `refreshToken`, tu auras une erreur `401 Unauthorized`.
---
## 🧪 Résumé des tests dans Postman
| Étape       | Méthode | URL                       | Body requis ? | Réponse attendue               |
| ----------- | ------- | ------------------------- | ------------- | ------------------------------ |
| Login       | POST    | `/api/auth/login`         | ✅             | `accessToken` + `refreshToken` |
| Refresh     | POST    | `/api/auth/refresh-token` | ✅             | nouveau `accessToken`          |
| Déconnexion | POST    | `/api/auth/logout`        | ✅             | message de succès              |
---

