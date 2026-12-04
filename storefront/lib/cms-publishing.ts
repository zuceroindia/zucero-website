import "server-only";

import { DEFAULT_CMS_CONFIG, mergeWithDefaultCMS, publicCMSConfig, CMS_BUCKET, CMS_CONFIG_PATH, type CMSConfig } from "@/lib/cms";
import { supabaseAdmin } from "@/lib/supabase-admin";

const HISTORY_BUCKET = "site-admin";
const HISTORY_PATH = "website-content-history.json";
const LEGACY_HISTORY_PATH = "config/commits.json";
function catalogPath(revision: string) {
  return `catalog-revisions/${encodeURIComponent(revision)}.json`;
}

const EMPTY_REVISION = "1970-01-01T00:00:00.000Z";

export type CMSCommit = {
  id: string;
  message: string;
  author: string;
  timestamp: string;
};

type Snapshot = CMSCommit & { configSnapshot: CMSConfig };

function isMissing(error: { status?: number; statusCode?: string; message: string }) {
  return error.status === 404 || error.statusCode === "404" || /^(object|bucket) not found\.?$/i.test(error.message);
}

async function download(bucket: string, path: string) {
  const { data, error } = await supabaseAdmin().storage.from(bucket).download(path);
  if (error && !isMissing(error)) throw error;
  return data ? JSON.parse(await data.text()) : null;
}

export async function getEditableCMSConfig() {
  const saved = await download(CMS_BUCKET, CMS_CONFIG_PATH);
  if (saved !== null && (typeof saved !== "object" || Array.isArray(saved))) {
    throw new Error("The saved website configuration is invalid.");
  }
  if (saved?.catalogVersion === 1 && typeof saved.updatedAt === "string") {
    const catalog = await download(HISTORY_BUCKET, catalogPath(saved.updatedAt));
    if (Array.isArray(catalog)) {
      saved.products = catalog;
    } else if (Array.isArray(catalog?.products)) {
      saved.products = catalog.products;
      saved.editorialPages = catalog.editorialPages;
      saved.journal = catalog.journal;
      saved.homepageSpotlights = catalog.homepageSpotlights ?? saved.homepageSpotlights;
    } else {
      throw new Error("The editable website revision is missing.");
    }
  }
  const config = mergeWithDefaultCMS(saved);
  config.updatedAt = typeof saved?.updatedAt === "string" ? saved.updatedAt : EMPTY_REVISION;
  return config;
}

export async function getCMSHistory(): Promise<Snapshot[]> {
  const history = await download(HISTORY_BUCKET, HISTORY_PATH)
    ?? await download(CMS_BUCKET, LEGACY_HISTORY_PATH)
    ?? [];
  if (!Array.isArray(history)) throw new Error("The saved website history is invalid.");
  return history;
}

export function historyMetadata(history: Snapshot[]): CMSCommit[] {
  return history.map(({ id, message, author, timestamp }) => ({ id, message, author, timestamp }));
}

async function ensureBucket(bucket: string, isPublic: boolean) {
  const storage = supabaseAdmin().storage;
  const { data, error } = await storage.getBucket(bucket);
  if (!error) {
    if (!isPublic && data?.public === true) throw new Error("Website history storage must be private.");
    return;
  }
  if (!isMissing(error)) throw error;
  const { error: createError } = await storage.createBucket(bucket, { public: isPublic });
  if (createError && !/already exists/i.test(createError.message)) throw createError;
}

async function upload(bucket: string, path: string, payload: unknown) {
  const { error } = await supabaseAdmin().storage.from(bucket).upload(path, JSON.stringify(payload), {
    contentType: "application/json",
    upsert: true,
    cacheControl: "0",
  });
  if (error) throw error;
}

export class CMSConflict extends Error {}

export async function publishCMS(
  candidate: CMSConfig,
  expectedUpdatedAt: string,
  history: Snapshot[],
  message: string,
) {
  const current = await getEditableCMSConfig();
  if (current.updatedAt !== expectedUpdatedAt) {
    throw new CMSConflict("The live site changed since this editor loaded. Reload the current version before publishing.");
  }

  await ensureBucket(HISTORY_BUCKET, false);
  await ensureBucket(CMS_BUCKET, true);

  const previous: Snapshot = {
    id: crypto.randomUUID(),
    message: "Live version before " + message,
    author: "Admin",
    timestamp: current.updatedAt === EMPTY_REVISION ? new Date().toISOString() : current.updatedAt,
    configSnapshot: current,
  };
  const nextHistory = [previous, ...history].slice(0, 50);
  const config = mergeWithDefaultCMS(candidate);
  config.updatedAt = new Date(Math.max(Date.now(), Date.parse(current.updatedAt) + 1 || 0)).toISOString();

  // Archive the previous version before replacing the live object.
  await upload(HISTORY_BUCKET, HISTORY_PATH, nextHistory);
  if (config.catalogVersion === 1) {
    await upload(HISTORY_BUCKET, catalogPath(config.updatedAt), {
      products: config.products,
      editorialPages: config.editorialPages,
      journal: config.journal,
      homepageSpotlights: config.homepageSpotlights,
    });
  }
  await upload(CMS_BUCKET, CMS_CONFIG_PATH, publicCMSConfig(config));
  return { config, commits: historyMetadata(nextHistory) };
}

export function isEditableCMSConfig(value: unknown): value is CMSConfig {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const input = value as Record<string, unknown>;
  return Object.entries(DEFAULT_CMS_CONFIG).every(([key, defaultValue]) => {
    const field = input[key];
    if (field === undefined && ["editorialPages", "homepageSections", "homepageSpotlights", "homepageEditorial", "journal", "footerGroups", "pageMetadata"].includes(key)) return true;
    if (Array.isArray(defaultValue)) return Array.isArray(field);
    if (defaultValue && typeof defaultValue === "object") {
      return !!field && typeof field === "object" && !Array.isArray(field);
    }
    return typeof field === typeof defaultValue;
  });
}
