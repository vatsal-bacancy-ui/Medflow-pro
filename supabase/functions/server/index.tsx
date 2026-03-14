import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

const PREFIX = "/make-server-613ee791";

// Valid entity types
const ENTITY_TYPES = [
  "user", "patient", "provider", "pharmacy", "prescription",
  "medication", "drugInteraction", "insurancePlan", "adherenceRecord",
  "priorAuthorization", "clinicalAlert", "refillRequest", "auditLog",
  "patientInsuranceMap",
] as const;

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get(`${PREFIX}/health`, (c) => {
  return c.json({ status: "ok" });
});

// ========================================
// GET all entities of a type
// ========================================
app.get(`${PREFIX}/entities/:type`, async (c) => {
  const type = c.req.param("type");
  try {
    const items = await kv.getByPrefix(`${type}::`);
    console.log(`GET /entities/${type} -> ${items.length} items`);
    return c.json({ data: items });
  } catch (error) {
    console.log(`Error fetching ${type}: ${error}`);
    return c.json({ error: `Failed to fetch ${type}: ${error}` }, 500);
  }
});

// ========================================
// GET single entity by type and id
// ========================================
app.get(`${PREFIX}/entities/:type/:id`, async (c) => {
  const { type, id } = c.req.param();
  try {
    const item = await kv.get(`${type}::${id}`);
    if (!item) {
      return c.json({ error: `${type} ${id} not found` }, 404);
    }
    return c.json({ data: item });
  } catch (error) {
    console.log(`Error fetching ${type}/${id}: ${error}`);
    return c.json({ error: `Failed to fetch ${type}/${id}: ${error}` }, 500);
  }
});

// ========================================
// POST create or upsert a single entity
// ========================================
app.post(`${PREFIX}/entities/:type`, async (c) => {
  const type = c.req.param("type");
  try {
    const body = await c.req.json();
    const id = body.id;
    if (!id) {
      return c.json({ error: "Entity must have an 'id' field" }, 400);
    }
    await kv.set(`${type}::${id}`, body);
    console.log(`POST /entities/${type} -> saved ${id}`);
    return c.json({ data: body });
  } catch (error) {
    console.log(`Error creating ${type}: ${error}`);
    return c.json({ error: `Failed to create ${type}: ${error}` }, 500);
  }
});

// ========================================
// PUT update an entity
// ========================================
app.put(`${PREFIX}/entities/:type/:id`, async (c) => {
  const { type, id } = c.req.param();
  try {
    const updates = await c.req.json();
    const existing = await kv.get(`${type}::${id}`);
    if (!existing) {
      return c.json({ error: `${type} ${id} not found` }, 404);
    }
    const merged = { ...existing, ...updates };
    await kv.set(`${type}::${id}`, merged);
    console.log(`PUT /entities/${type}/${id} -> updated`);
    return c.json({ data: merged });
  } catch (error) {
    console.log(`Error updating ${type}/${id}: ${error}`);
    return c.json({ error: `Failed to update ${type}/${id}: ${error}` }, 500);
  }
});

// ========================================
// DELETE an entity
// ========================================
app.delete(`${PREFIX}/entities/:type/:id`, async (c) => {
  const { type, id } = c.req.param();
  try {
    await kv.del(`${type}::${id}`);
    console.log(`DELETE /entities/${type}/${id} -> removed`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting ${type}/${id}: ${error}`);
    return c.json({ error: `Failed to delete ${type}/${id}: ${error}` }, 500);
  }
});

// ========================================
// POST batch upsert (for seeding or bulk ops)
// ========================================
app.post(`${PREFIX}/entities/:type/batch`, async (c) => {
  const type = c.req.param("type");
  try {
    const { items } = await c.req.json();
    if (!Array.isArray(items)) {
      return c.json({ error: "Body must contain 'items' array" }, 400);
    }
    const keys = items.map((item: any) => `${type}::${item.id}`);
    await kv.mset(keys, items);
    console.log(`POST /entities/${type}/batch -> saved ${items.length} items`);
    return c.json({ data: { count: items.length } });
  } catch (error) {
    console.log(`Error batch saving ${type}: ${error}`);
    return c.json({ error: `Failed to batch save ${type}: ${error}` }, 500);
  }
});

// ========================================
// POST seed check - returns which types already have data
// ========================================
app.post(`${PREFIX}/seed-check`, async (c) => {
  try {
    const results: Record<string, number> = {};
    for (const type of ENTITY_TYPES) {
      const items = await kv.getByPrefix(`${type}::`);
      results[type] = items.length;
    }
    console.log(`Seed check results:`, results);
    return c.json({ data: results });
  } catch (error) {
    console.log(`Error in seed check: ${error}`);
    return c.json({ error: `Seed check failed: ${error}` }, 500);
  }
});

// ========================================
// DELETE all data for a type (admin reset)
// ========================================
app.delete(`${PREFIX}/entities/:type/all`, async (c) => {
  const type = c.req.param("type");
  try {
    const items = await kv.getByPrefix(`${type}::`);
    if (items.length > 0) {
      // We need to reconstruct the keys - items only have values
      // Use getByPrefix with key retrieval approach
      const client = (await import("jsr:@supabase/supabase-js@2.49.8")).createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      );
      const { data } = await client.from("kv_store_613ee791").select("key").like("key", `${type}::%`);
      if (data && data.length > 0) {
        await kv.mdel(data.map((d: any) => d.key));
      }
    }
    console.log(`DELETE /entities/${type}/all -> cleared`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error clearing ${type}: ${error}`);
    return c.json({ error: `Failed to clear ${type}: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);