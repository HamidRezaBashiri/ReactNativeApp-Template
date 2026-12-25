const SENSITIVE_KEY_PATTERN =
  /pass(word)?|token|auth(orization)?|cookie|secret|api[-_]?key|email|ssn|card|cvv/i;

const REDACTED = '[REDACTED]';

export function redactValue(value: unknown, depth = 0): unknown {
  if (depth > 4) {
    return '[MAX_DEPTH]';
  }
  if (value === null || value === undefined) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, depth + 1));
  }
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      ...(depth === 0 && value.stack ? { stack: value.stack } : {}),
    };
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        out[key] = REDACTED;
      } else {
        out[key] = redactValue(entry, depth + 1);
      }
    }
    return out;
  }
  return value;
}

export function redactContext(
  context?: Record<string, unknown>,
): Record<string, unknown> | undefined {
  if (!context) {
    return undefined;
  }
  return redactValue(context) as Record<string, unknown>;
}
