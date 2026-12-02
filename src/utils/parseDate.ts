const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const parseDate = (dateString: string | null): Date | undefined => {
	if (dateString === null) return undefined;
	const match = DATE_PATTERN.exec(dateString);
	if (!match) return undefined;
	const [, year, month, day] = match;
	const date = new Date(Number(year), Number(month) - 1, Number(day));
	const resultYear = date.getFullYear();
	const resultMonth = date.getMonth() + 1;
	const resultDay = date.getDate();

	if (
		resultYear !== Number(year) ||
		resultMonth !== Number(month) ||
		resultDay !== Number(day)
	) {
		return undefined;
	}

	return date;
};

export default parseDate;
