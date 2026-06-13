const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchJSON(endpoint) {
  const response = await fetch(`${API_BASE}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }
  return response.json();
}

export async function getServices() {
  return fetchJSON('/services');
}

export async function getProjects() {
  return fetchJSON('/projects');
}

export async function getTeam() {
  return fetchJSON('/team');
}

export async function submitContact(formData) {
  const response = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to send message');
  }

  return data;
}
