export declare function parseEnumParam<T extends Record<string, string>>(value: string | undefined, enumObject: T, paramName: string): T[keyof T] | undefined;
