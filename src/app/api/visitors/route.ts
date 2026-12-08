import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

interface VisitorStore {
  date: string;
  today: number;
  total: number;
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "visitors.json");
const BASELINE_TOTAL = 7883;
const BASELINE_TODAY = 39;

const globalForVisitors = globalThis as typeof globalThis & {
  __macsVisitorStore?: VisitorStore;
};

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

async function readStore(): Promise<VisitorStore> {
  const todayKey = getTodayKey();

  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<VisitorStore>;
    const store: VisitorStore = {
      date: parsed.date ?? todayKey,
      today: typeof parsed.today === "number" ? parsed.today : BASELINE_TODAY,
      total: typeof parsed.total === "number" ? parsed.total : BASELINE_TOTAL,
    };

    if (store.date !== todayKey) {
      store.date = todayKey;
      store.today = 1;
    }

    globalForVisitors.__macsVisitorStore = store;
    return store;
  } catch {
    const fallback = globalForVisitors.__macsVisitorStore ?? {
      date: todayKey,
      today: BASELINE_TODAY,
      total: BASELINE_TOTAL,
    };
    if (fallback.date !== todayKey) {
      fallback.date = todayKey;
      fallback.today = 1;
    }
    globalForVisitors.__macsVisitorStore = fallback;
    return fallback;
  }
}

async function writeStore(store: VisitorStore): Promise<void> {
  globalForVisitors.__macsVisitorStore = store;
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Gracefully keep in-memory store on read-only serverless filesystems
  }
}

export async function GET() {
  const laravelBase = process.env.LARAVEL_API_URL;
  if (laravelBase) {
    try {
      const upstream = await fetch(`${laravelBase}/api/v1/visitors`, {
        cache: "no-store",
      });
      if (upstream.ok) {
        const data = await upstream.json();
        return NextResponse.json(data, {
          headers: { "Cache-Control": "no-store" },
        });
      }
    } catch {
      // Fallback to local server store
    }
  }

  const store = await readStore();
  return NextResponse.json(store, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST() {
  const laravelBase = process.env.LARAVEL_API_URL;
  if (laravelBase) {
    try {
      const upstream = await fetch(`${laravelBase}/api/v1/visitors`, {
        method: "POST",
        cache: "no-store",
      });
      if (upstream.ok) {
        const data = await upstream.json();
        return NextResponse.json(data, {
          headers: { "Cache-Control": "no-store" },
        });
      }
    } catch {
      // Fallback to local server store
    }
  }

  const store = await readStore();
  const todayKey = getTodayKey();

  const updated: VisitorStore = {
    date: todayKey,
    today: store.date === todayKey ? store.today + 1 : 1,
    total: store.total + 1,
  };

  await writeStore(updated);

  return NextResponse.json(updated, {
    headers: { "Cache-Control": "no-store" },
  });
}
