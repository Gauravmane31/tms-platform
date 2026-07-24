import axios from 'axios'

/**
 * Centralised Axios instance for all BharatYuva API calls.
 * Base URL is read from the .env file via Vite's import.meta.env,
 * so swapping environments (Dev → Staging → Prod) is a single variable change.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000, // 10-second timeout to avoid eternal loading
})

/* ── Response interceptor: normalise errors ─────────────────────────────────
   Django DRF wraps validation errors inside `detail` or field-keyed objects.
   This interceptor extracts a human-readable message for easy display. */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data
    if (data) {
      // DRF validation errors come as { field: ["msg"], ... } or { detail: "msg" }
      const messages = data.detail
        ? data.detail
        : Object.values(data).flat().join(' ')
      error.message = messages || error.message
    }
    return Promise.reject(error)
  }
)

export default api
