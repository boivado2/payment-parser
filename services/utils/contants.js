// Supported currencies
const SUPPORTED_CURRENCIES = ['NGN', 'USD', 'GBP', 'GHS'];

// core/constants/status-codes.js
// Payment instruction status codes

const PAYMENT_STATUS_CODES = {
	// Success codes
	SUCCESSFUL: 'AP00',
	PENDING: 'AP02',

	// Amount errors
	INVALID_AMOUNT: 'AM01',

	// Currency errors
	CURRENCY_MISMATCH: 'CU01',
	UNSUPPORTED_CURRENCY: 'CU02',

	// Account errors
	INSUFFICIENT_FUNDS: 'AC01',
	SAME_ACCOUNT: 'AC02',
	ACCOUNT_NOT_FOUND: 'AC03',
	INVALID_ACCOUNT_FORMAT: 'AC04',

	// Date errors
	INVALID_DATE_FORMAT: 'DT01',

	// Syntax/Parsing errors
	MISSING_KEYWORD: 'SY01',
	INVALID_ORDER: 'SY02',
	MALFORMED: 'SY03',
};

const PAYMENT_STATUSES = {
	SUCCESSFUL: 'successful',
	PENDING: 'pending',
	FAILED: 'failed',
};

module.exports = {
	PAYMENT_STATUS_CODES,
	PAYMENT_STATUSES,
	SUPPORTED_CURRENCIES,
};
