// Helper function to validate date format YYYY-MM-DD
function isValidDateFormat(dateStr) {
	if (!dateStr || typeof dateStr !== 'string') return false;
	if (dateStr.length !== 10) return false;
	if (dateStr[4] !== '-' || dateStr[7] !== '-') return false;

	const parts = dateStr.split('-');
	if (parts.length !== 3) return false;

	const year = parts[0];
	const month = parts[1];
	const day = parts[2];

	if (year.length !== 4 || month.length !== 2 || day.length !== 2) return false;

	for (let i = 0; i < year.length; i++) {
		if (year[i] < '0' || year[i] > '9') return false;
	}
	for (let i = 0; i < month.length; i++) {
		if (month[i] < '0' || month[i] > '9') return false;
	}
	for (let i = 0; i < day.length; i++) {
		if (day[i] < '0' || day[i] > '9') return false;
	}

	return true;
}

// Helper function to compare dates (only date portion, ignore time)
function isDateInFuture(dateStr) {
	const now = new Date();
	const currentDate = new Date(
		Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
	);

	const parts = dateStr.split('-');
	const year = parseInt(parts[0], 10);
	const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
	const day = parseInt(parts[2], 10);

	const instructionDate = new Date(Date.UTC(year, month, day));

	return instructionDate > currentDate;
}

module.exports = {
	isValidDateFormat,
	isDateInFuture,
};
