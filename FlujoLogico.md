# Flujo Lógico: Solicitud a `/api/questions`

## Diagrama de flujo

```
┌─────────────────────────────────────────────────────────────────────────┐
│ 1. CLIENT                                                                 │
│    GET http://localhost:3000/api/questions?amount=5&category=21         │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 2. server.js                                                              │
│    • Carga app.js en puerto 3000                                         │
│    • Inyecta middlewares globales (logger, express.json)                 │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 3. src/app.js                                                             │
│    • Monta todas las rutas en /api                                       │
│    • Redirecciona a routes/index.js                                      │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 4. src/routes/index.js                                                    │
│    • Rutas registradas:                                                  │
│      ├─ /categories → categoryRoutes.js                                  │
│      └─ /questions → questionRoutes.js  ← AQUÍ VA                        │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 5. src/routes/questionRoutes.js                                           │
│    • GET / → getQuestions (del controlador)                              │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 6. src/controllers/questionController.js [getQuestions]                   │
│    • Valida amount ∈ [1, 50] (default=10)                               │
│    • Valida category > 0 (optional)                                      │
│    • Construye params: { amount: 5, category: 21 }                       │
│    • Llama: questionService.getQuestions(params)                         │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 7. src/services/question.Service.js [getQuestions]                        │
│    • Llama: apiClient.get('/api.php', { params })                        │
│    • Recibe respuesta de Open Trivia DB con response_code                │
│    • Si response_code ≠ 0: mapea error (1→404, 2→400, 3→404, etc)      │
│    • Extrae array results[] y lo devuelve                                │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 8. src/services/apiClient.js                                              │
│    • Cliente axios preconfigurado                                        │
│    • baseURL = process.env.TRIVIA_API_BASE_URL                           │
│    • timeout = 5000ms                                                    │
│    • Realiza request HTTP a API externa                                  │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 9. OPEN TRIVIA DB (API externa)                                          │
│    https://opentdb.com/api.php?amount=5&category=21                     │
│    Devuelve: {                                                           │
│      "response_code": 0,                                                 │
│      "results": [ {...}, {...}, ... ]                                    │
│    }                                                                      │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 10. Vuelta → questionService → questionController                         │
│    • Service extrae results[] y lo devuelve                              │
│    • Controller recibe array de preguntas                                │
│    • Envía respuesta JSON:                                               │
│      {                                                                   │
│        "success": true,                                                  │
│        "total": 5,                                                       │
│        "data": [ {...}, {...}, ... ]                                     │
│      }                                                                   │
└──────────────────────────┬──────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 11. HTTP 200 → CLIENT                                                     │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Manejo de errores

| Escenario | Response Code | HTTP Status | Mensaje |
|-----------|---------------|-------------|---------|
| Parámetro `amount` inválido | — | 400 | "El parámetro \"amount\" debe ser un entero entre 1 y 50." |
| Parámetro `category` inválido | — | 400 | "El parámetro \"category\" debe ser un entero positivo válido." |
| No hay preguntas suficientes | 1 | 404 | "No hay suficientes preguntas para la consulta solicitada." |
| Parámetro inválido en API | 2 | 400 | "Los parámetros enviados no son válidos." |
| Token no existe | 3 | 404 | "El token de sesión no existe." |
| Token sin preguntas | 4 | 409 | "El token de sesión no tiene más preguntas disponibles." |
| Rate limit excedido | 5 | 429 | "Se superó el límite de solicitudes permitido por la API externa." |

---

## Componentes principales

### 1. **Punto de entrada**: `server.js`
- Instancia la aplicación Express
- Escucha en el puerto configurado (default: 3000)

### 2. **Configuración global**: `src/app.js`
- Middlewares: logger, express.json
- Enrutador principal en `/api`
- Manejo de rutas no encontradas (404)
- Error handler global

### 3. **Rutas**: `src/routes/`
- **index.js**: Agrupa todas las rutas (`/categories`, `/questions`)
- **questionRoutes.js**: Define `GET /` → `getQuestions`

### 4. **Controlador**: `src/controllers/questionController.js`
- Valida parámetros de entrada
- Llama al servicio
- Maneja errores con `statusCode`
- Devuelve JSON con `success`, `total`, `data`

### 5. **Servicio**: `src/services/question.Service.js`
- Consulta API externa vía axios
- Mapea `response_code` (0-5) a errores locales
- Extrae `results[]` y lo devuelve

### 6. **Cliente HTTP**: `src/services/apiClient.js`
- Instancia axios preconfigurada
- BaseURL y timeout desde variables de entorno

---

## Ejemplo de solicitud completa

```bash
# Request
GET http://localhost:3000/api/questions?amount=5&category=21

# Response (HTTP 200)
{
  "success": true,
  "total": 5,
  "data": [
    {
      "category": "Sports",
      "type": "multiple",
      "difficulty": "medium",
      "question": "What is the largest stadium...",
      "correct_answer": "...",
      "incorrect_answers": ["...", "...", "..."]
    },
    ...
  ]
}
```
