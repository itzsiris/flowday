const formatDateLong = (dateInput: Date | string): string => {
	const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
	const month = date.toLocaleDateString("en-US", { month: "long" });
	const day = date.toLocaleDateString("en-US", { day: "2-digit" });
	return `${month}, ${day}`;
};

export { formatDateLong };
