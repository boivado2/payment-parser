// core/messages/payment.js
// All payment-related error and success messages

module.exports = {
	// Success Messages
	TRANSACTION_SUCCESSFUL: 'Transaction executed successfully',
	TRANSACTION_PENDING: 'Transaction scheduled for future execution',

	// Amount Validation Errors (AM01)
	AMOUNT_MUST_BE_POSITIVE: 'Amount must be a positive integer',
	AMOUNT_NO_DECIMALS: 'Amount must be a positive integer (no decimals allowed)',
	AMOUNT_INVALID: 'Invalid amount format',

	// Currency Validation Errors (CU01, CU02)
	CURRENCY_MISMATCH: 'Account currency mismatch',
	CURRENCY_UNSUPPORTED:
		'Unsupported currency. Only NGN, USD, GBP, and GHS are supported',

	// Account Validation Errors (AC01-AC04)
	INSUFFICIENT_FUNDS: 'Insufficient funds in debit account',
	SAME_ACCOUNT_ERROR: 'Debit and credit accounts cannot be the same',
	ACCOUNT_NOT_FOUND: 'Account not found',
	INVALID_ACCOUNT_FORMAT: 'Invalid account ID format',

	// Date Validation Errors (DT01)
	INVALID_DATE_FORMAT: 'Invalid date format. Expected YYYY-MM-DD',

	// Syntax/Parsing Errors (SY01-SY03)
	MISSING_KEYWORD: 'Missing required keyword',
	INVALID_KEYWORD_ORDER: 'Invalid keyword order',
	MALFORMED_INSTRUCTION: 'Malformed instruction: unable to parse keywords',
	MALFORMED_AMOUNT_CURRENCY:
		'Malformed instruction: missing amount or currency',

	// Specific keyword errors
	MISSING_DEBIT_OR_CREDIT:
		'Missing required keyword: instruction must start with DEBIT or CREDIT',
	MISSING_FROM_KEYWORD: 'Missing required keyword: FROM',
	MISSING_TO_KEYWORD: 'Missing required keyword: TO',
	MISSING_ACCOUNT_KEYWORD: 'Missing required keyword: ACCOUNT',
	MISSING_FOR_CREDIT_TO: 'Missing required keywords: FOR CREDIT TO ACCOUNT',
	MISSING_FOR_DEBIT_FROM: 'Missing required keywords: FOR DEBIT FROM ACCOUNT',
};
