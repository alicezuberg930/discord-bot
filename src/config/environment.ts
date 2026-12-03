export interface EnvironmentVariables {
  PORT: number;
  DATABASE_ENABLED: boolean;
  DATABASE_URL?: string;
  DISCORD_ENABLED: boolean;
  DISCORD_TOKEN?: string;
  DISCORD_CLIENT_ID?: string;
  DISCORD_GUILD_ID?: string;
  OLLAMA_BASE_URL: string;
  OLLAMA_MODEL: string;
  BEARER_TOKEN?: string;
  VERIFICATION_CHANNEL_ID?: string;
  VERIFIED_ROLE_ID?: string;
  VERIFIED_ROLE_NAME: string;
  /**
   * Other roles (e.g. promoted ranks) whose holders also count as verified.
   * The bot never assigns them; it only stops asking those members to verify.
   */
  EXTRA_VERIFIED_ROLE_IDS: string[];
  /** Login for GET /export-excel; the endpoint is disabled when unset. */
  EXPORT_USERNAME?: string;
  EXPORT_PASSWORD?: string;
}

const MIN_EXPORT_PASSWORD_LENGTH = 12;

function exportCredentials(
  config: Record<string, unknown>,
): Pick<EnvironmentVariables, 'EXPORT_USERNAME' | 'EXPORT_PASSWORD'> {
  const username = optionalConfiguredString(config, 'EXPORT_USERNAME');
  const password = optionalConfiguredString(config, 'EXPORT_PASSWORD');

  if (!username && !password) {
    return { EXPORT_USERNAME: undefined, EXPORT_PASSWORD: undefined };
  }

  if (!username || !password) {
    throw new Error(
      'EXPORT_USERNAME and EXPORT_PASSWORD must be set together (or both left empty to disable /export-excel)',
    );
  }

  if (username.includes(':')) {
    throw new Error('EXPORT_USERNAME must not contain ":"');
  }

  if (password.length < MIN_EXPORT_PASSWORD_LENGTH) {
    throw new Error(
      `EXPORT_PASSWORD must be at least ${MIN_EXPORT_PASSWORD_LENGTH} characters long`,
    );
  }

  return { EXPORT_USERNAME: username, EXPORT_PASSWORD: password };
}

function roleIdList(config: Record<string, unknown>, key: string): string[] {
  const ids = (optionalString(config, key) ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter((id) => id.length > 0);

  for (const id of ids) {
    if (!/^\d{17,20}$/.test(id)) {
      throw new Error(
        `${key} must be a comma-separated list of Discord role IDs (got "${id}")`,
      );
    }
  }

  return [...new Set(ids)];
}

const PLACEHOLDER_PREFIX = 'replace-with-';

function optionalString(
  config: Record<string, unknown>,
  key: string,
): string | undefined {
  const value = config[key];

  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmedValue = value.trim();
  return trimmedValue.length > 0 ? trimmedValue : undefined;
}

function requiredString(config: Record<string, unknown>, key: string): string {
  const value = optionalString(config, key);

  if (!value || value.startsWith(PLACEHOLDER_PREFIX)) {
    throw new Error(`${key} must be set to a real value in .env`);
  }

  return value;
}

function optionalConfiguredString(
  config: Record<string, unknown>,
  key: string,
): string | undefined {
  const value = optionalString(config, key);

  return value?.startsWith(PLACEHOLDER_PREFIX) ? undefined : value;
}

function integerValue(
  config: Record<string, unknown>,
  key: string,
  defaultValue: number,
  minimum: number,
  maximum: number,
): number {
  const rawValue = optionalString(config, key) ?? String(defaultValue);
  const value = Number(rawValue);

  if (!Number.isInteger(value) || value < minimum || value > maximum) {
    throw new Error(
      `${key} must be an integer between ${minimum} and ${maximum}`,
    );
  }

  return value;
}

function booleanValue(
  config: Record<string, unknown>,
  key: string,
  defaultValue: boolean,
): boolean {
  const value = optionalString(config, key);

  if (value === undefined) {
    return defaultValue;
  }

  if (['true', '1', 'yes', 'on'].includes(value.toLowerCase())) {
    return true;
  }

  if (['false', '0', 'no', 'off'].includes(value.toLowerCase())) {
    return false;
  }

  throw new Error(`${key} must be true or false`);
}

function portValue(config: Record<string, unknown>): number {
  return integerValue(config, 'PORT', 3_000, 1, 65_535);
}

function httpUrlValue(
  config: Record<string, unknown>,
  key: string,
  defaultValue: string,
): string {
  const value = optionalString(config, key) ?? defaultValue;

  try {
    const url = new URL(value);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error('unsupported protocol');
    }

    return url.toString().replace(/\/$/, '');
  } catch {
    throw new Error(`${key} must be a valid HTTP or HTTPS URL`);
  }
}

export function validateEnvironment(
  config: Record<string, unknown>,
): EnvironmentVariables {
  const discordEnabled = booleanValue(config, 'DISCORD_ENABLED', true);
  const databaseEnabled = booleanValue(config, 'DATABASE_ENABLED', true);
  const discordToken = discordEnabled
    ? requiredString(config, 'DISCORD_TOKEN')
    : optionalString(config, 'DISCORD_TOKEN');
  const discordClientId = discordEnabled
    ? requiredString(config, 'DISCORD_CLIENT_ID')
    : optionalString(config, 'DISCORD_CLIENT_ID');

  return {
    PORT: portValue(config),
    DATABASE_ENABLED: databaseEnabled,
    DATABASE_URL: databaseEnabled
      ? requiredString(config, 'DATABASE_URL')
      : optionalConfiguredString(config, 'DATABASE_URL'),
    DISCORD_ENABLED: discordEnabled,
    DISCORD_TOKEN: discordToken,
    DISCORD_CLIENT_ID: discordClientId,
    DISCORD_GUILD_ID: optionalString(config, 'DISCORD_GUILD_ID'),
    OLLAMA_BASE_URL: httpUrlValue(
      config,
      'OLLAMA_BASE_URL',
      'http://192.168.1.48:11434',
    ),
    OLLAMA_MODEL: optionalString(config, 'OLLAMA_MODEL') ?? 'qwen3.8:27b-q8_0',
    BEARER_TOKEN: optionalConfiguredString(config, 'BEARER_TOKEN'),
    VERIFICATION_CHANNEL_ID: optionalString(config, 'VERIFICATION_CHANNEL_ID'),
    VERIFIED_ROLE_ID: optionalString(config, 'VERIFIED_ROLE_ID'),
    VERIFIED_ROLE_NAME:
      optionalString(config, 'VERIFIED_ROLE_NAME') ?? 'member',
    EXTRA_VERIFIED_ROLE_IDS: roleIdList(config, 'EXTRA_VERIFIED_ROLE_IDS'),
    ...exportCredentials(config),
  };
}
