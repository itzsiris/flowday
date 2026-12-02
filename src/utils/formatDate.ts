const formatDate = (dateInput: Date | string): string => {
	const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
	return date.toLocaleDateString("en-CA");
};

export { formatDate };
