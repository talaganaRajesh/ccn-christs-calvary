import { NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

interface Settings {
  countdownTarget: string;
  liveStreamUrl: string;
  adminPassword: string;
}

const DEFAULT_SETTINGS: Settings = {
  countdownTarget: "",
  liveStreamUrl: "",
  adminPassword: "ccnadmin2024", // Change this in production
};

async function getSettings(): Promise<Settings> {
  try {
    const data = await readFile(SETTINGS_FILE, "utf-8");
    return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

async function saveSettings(settings: Settings): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2));
}

export async function GET() {
  const settings = await getSettings();
  // Don't expose the password
  return NextResponse.json({
    countdownTarget: settings.countdownTarget,
    liveStreamUrl: settings.liveStreamUrl,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { password, countdownTarget, liveStreamUrl } = body;

    const settings = await getSettings();

    if (password !== settings.adminPassword) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    if (countdownTarget !== undefined) settings.countdownTarget = countdownTarget;
    if (liveStreamUrl !== undefined) settings.liveStreamUrl = liveStreamUrl;

    await saveSettings(settings);

    return NextResponse.json({
      success: true,
      countdownTarget: settings.countdownTarget,
      liveStreamUrl: settings.liveStreamUrl,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
