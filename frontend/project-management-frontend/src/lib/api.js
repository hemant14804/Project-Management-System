export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

export const TOKEN_KEY = 'project_camp_access_token';
export const USER_KEY = 'project_camp_user';

export async function api(
  path,
  { method = 'GET', body, auth = true, form = false } = {}
) {
  const headers = {};
  const token = localStorage.getItem(TOKEN_KEY);

  if (!form) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    credentials: 'include',
    body: form ? body : body ? JSON.stringify(body) : undefined,
  });

  const payload = await response
    .json()
    .catch(() => ({ message: 'Unexpected server response' }));

  if (!response.ok) {
    throw new Error(payload.message || 'Request failed');
  }

  return payload;
}

export function getData(response) {
  return response?.data;
}

export function getStoredUser(fallback = null) {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function normalizeProjects(response) {
  return (getData(response) || []).map((item) =>
    item.project ? { ...item.project, role: item.role } : item
  );
}
