type RuntimeEnv = Record<string, string | boolean | undefined>;

export function getRuntimeEnv(): RuntimeEnv {
  try {
    return new Function('return import.meta.env')() as RuntimeEnv;
  } catch {
    return {};
  }
}

export function getEnvString(key: string, fallback = ''): string {
  const value = getRuntimeEnv()[key];
  return typeof value === 'string' ? value : fallback;
}

export function isDevEnvironment(): boolean {
  return getRuntimeEnv().DEV === true;
}

