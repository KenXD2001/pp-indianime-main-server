import { BadRequestException } from '@nestjs/common';

/**
 * Parse an enum query parameter against the Prisma-generated enum object.
 * Throws a 400 on invalid values instead of letting Prisma fail with a 500.
 * Returns undefined when the parameter is not provided.
 */
export function parseEnumParam<T extends Record<string, string>>(
  value: string | undefined,
  enumObject: T,
  paramName: string,
): T[keyof T] | undefined {
  if (value === undefined) {
    return undefined;
  }
  const values = Object.values(enumObject);
  if (values.includes(value)) {
    return value as T[keyof T];
  }
  throw new BadRequestException(
    `Invalid ${paramName}: "${value}". Expected one of: ${values.join(', ')}`,
  );
}
