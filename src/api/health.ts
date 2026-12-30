// EXPO_PUBLIC_* se incrusta en la app al compilar: nunca poner secretos acá.
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8088';

export type PartStatus = 'ok' | 'error' | 'unknown';

export type Health = {
  api: PartStatus;
  database: PartStatus;
  latencyMs?: number;
};

const UNREACHABLE: Health = { api: 'error', database: 'unknown' };

export async function fetchHealth(): Promise<Health> {
  const controller = new AbortController();
  // La API espera hasta 2 s a la base de datos antes de contestar.
  const timeout = setTimeout(() => controller.abort(), 5000);
  const startedAt = Date.now();

  try {
    const response = await fetch(`${API_URL}/health`, { signal: controller.signal });
    // 503 también trae el detalle de qué parte falló.
    if (response.status !== 200 && response.status !== 503) return UNREACHABLE;

    const body = await response.json();
    return {
      api: body.api === 'ok' ? 'ok' : 'error',
      database: body.database === 'ok' ? 'ok' : 'error',
      latencyMs: Date.now() - startedAt,
    };
  } catch {
    return UNREACHABLE;
  } finally {
    clearTimeout(timeout);
  }
}
