const isOneOf = <T extends readonly string[]>(
	values: T,
	value: string | null,
): value is T[number] =>
	value !== null && (values as readonly string[]).includes(value);

export default isOneOf;
