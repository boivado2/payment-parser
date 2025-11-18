function isValidAccountId(accountId) {
	if (!accountId || typeof accountId !== 'string') return false;
	// Only letters, numbers, hyphens, periods, and @ symbols
	for (let i = 0; i < accountId.length; i++) {
		const char = accountId[i];
		const isValid =
			(char >= 'a' && char <= 'z') ||
			(char >= 'A' && char <= 'Z') ||
			(char >= '0' && char <= '9') ||
			char === '-' ||
			char === '.' ||
			char === '@';
		if (!isValid) return false;
	}
	return true;
}
module.exports = isValidAccountId;
