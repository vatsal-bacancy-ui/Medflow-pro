import { projectId, publicAnonKey } from "/utils/supabase/info";

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-613ee791`;

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${publicAnonKey}`,
};

async function request(path: string, options?: RequestInit) {
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const json = await res.json();
  if (!res.ok) {
    console.error(`API error ${res.status} at ${path}:`, json);
    throw new Error(json.error || `Request failed: ${res.status}`);
  }
  return json;
}

// Fetch all entities of a type
export async function fetchAll<T>(type: string): Promise<T[]> {
  const { data } = await request(`/entities/${type}`);
  return data || [];
}

// Create or upsert a single entity
export async function createEntity<T extends { id: string }>(type: string, entity: T): Promise<T> {
  const { data } = await request(`/entities/${type}`, {
    method: "POST",
    body: JSON.stringify(entity),
  });
  return data;
}

// Update an entity (partial)
export async function updateEntity<T>(type: string, id: string, updates: Partial<T>): Promise<T> {
  const { data } = await request(`/entities/${type}/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });
  return data;
}

// Delete an entity
export async function deleteEntity(type: string, id: string): Promise<void> {
  await request(`/entities/${type}/${id}`, { method: "DELETE" });
}

// Batch upsert
export async function batchUpsert<T extends { id: string }>(type: string, items: T[]): Promise<void> {
  if (items.length === 0) return;
  await request(`/entities/${type}/batch`, {
    method: "POST",
    body: JSON.stringify({ items }),
  });
}

// Seed check - returns counts per entity type
export async function seedCheck(): Promise<Record<string, number>> {
  const { data } = await request("/seed-check", { method: "POST" });
  return data;
}
