import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  export interface ProvidedContext {
    supabase: { url: string; publishableKey: string; secretKey: string };
  }
}

const DEV_LOCK = '.next/dev/lock';
const LOCAL_HOSTS = ['127.0.0.1', 'localhost'];

/** `next dev` holds a lock file with its process ID while it runs. */
function isDevServerRunning(): boolean {
  if (!existsSync(DEV_LOCK)) return false;

  let pid: unknown;
  try {
    pid = JSON.parse(readFileSync(DEV_LOCK, 'utf8')).pid;
  } catch {
    // Windows blocks reading the file while the server holds it.
    return true;
  }
  if (typeof pid !== 'number') return true;

  try {
    process.kill(pid, 0); // Signal 0 only checks that the process exists.
    return true;
  } catch (error) {
    // The file outlives a crashed server. EPERM means that it is still alive.
    return (error as NodeJS.ErrnoException).code === 'EPERM';
  }
}

function readSupabaseStatus(): Record<string, string> {
  let output: string;
  try {
    output = execSync('npx supabase status -o json', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (cause) {
    throw new Error(
      'Local Supabase is not running. Start it with `npm run db:start`.',
      { cause },
    );
  }
  return JSON.parse(output);
}

export default function setup(project: TestProject) {
  if (isDevServerRunning()) {
    throw new Error(
      'Stop the development server first. It shares its database with the tests.',
    );
  }

  const status = readSupabaseStatus();
  const url = status.API_URL;
  const publishableKey = status.PUBLISHABLE_KEY;
  const secretKey = status.SECRET_KEY;
  if (!url || !publishableKey || !secretKey) {
    throw new Error('`supabase status` did not return the URL and API keys.');
  }

  // The suites delete data, so they must never reach a hosted project.
  if (!LOCAL_HOSTS.includes(new URL(url).hostname)) {
    throw new Error(`Refusing to run: ${url} is not a local database.`);
  }

  project.provide('supabase', { url, publishableKey, secretKey });
}
