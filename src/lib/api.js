const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export function getApiBaseUrl() {
  return API_URL;
}

export async function apiFetch(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Accept': 'application/json', 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;
  if (!response.ok) {
    const message = data?.message || 'Erro de requisição';
    throw new Error(message);
  }
  return data;
}


