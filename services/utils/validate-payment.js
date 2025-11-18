const { PaymentMessages } = require('@app-core/messages');
const { PAYMENT_STATUS_CODES, SUPPORTED_CURRENCIES } = require('./contants');
const isValidAccountId = require('./validate-accountId');
const { isValidDateFormat } = require('./validate-date');

function validatePayment(parsed, accounts) {
	// Validate amount
	if (parsed.amount !== null) {
		// Check if amount contains decimal point
		if (parsed.amount.indexOf('.') !== -1) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.INVALID_AMOUNT,
				statusReason: PaymentMessages.AMOUNT_NO_DECIMALS,
			};
		}

		const amountNum = parseInt(parsed.amount, 10);
		if (Number.isNaN(amountNum) || amountNum <= 0) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.INVALID_AMOUNT,
				statusReason: PaymentMessages.AMOUNT_MUST_BE_POSITIVE,
			};
		}

		// Validate currency
		if (
			parsed.currency &&
			SUPPORTED_CURRENCIES.indexOf(parsed.currency) === -1
		) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.UNSUPPORTED_CURRENCY,
				statusReason: PaymentMessages.CURRENCY_UNSUPPORTED,
			};
		}

		// Validate account IDs
		if (parsed.debitAccount && !isValidAccountId(parsed.debitAccount)) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.INVALID_ACCOUNT_FORMAT,
				statusReason: `${PaymentMessages.INVALID_ACCOUNT_FORMAT} for debit account`,
			};
		}

		if (parsed.creditAccount && !isValidAccountId(parsed.creditAccount)) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.INVALID_ACCOUNT_FORMAT,
				statusReason: `${PaymentMessages.INVALID_ACCOUNT_FORMAT} for credit account`,
			};
		}

		// Validate same account
		if (
			parsed.debitAccount &&
			parsed.creditAccount &&
			parsed.debitAccount === parsed.creditAccount
		) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.SAME_ACCOUNT,
				statusReason: PaymentMessages.SAME_ACCOUNT_ERROR,
			};
		}

		// Find accounts
		const debitAcct = accounts.find(acc => acc.id === parsed.debitAccount);
		const creditAcct = accounts.find(acc => acc.id === parsed.creditAccount);

		if (!debitAcct) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.ACCOUNT_NOT_FOUND,
				statusReason: `${PaymentMessages.ACCOUNT_NOT_FOUND}: ${parsed.debitAccount}`,
			};
		}

		if (!creditAcct) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.ACCOUNT_NOT_FOUND,
				statusReason: `${PaymentMessages.ACCOUNT_NOT_FOUND}: ${parsed.creditAccount}`,
			};
		}

		// Validate currency match
		if (debitAcct.currency !== creditAcct.currency) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.CURRENCY_MISMATCH,
				statusReason: PaymentMessages.CURRENCY_MISMATCH,
				debitAccount: debitAcct,
				creditAccount: creditAcct,
			};
		}

		// Validate sufficient funds
		if (debitAcct.balance < amountNum) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.INSUFFICIENT_FUNDS,
				statusReason: `${PaymentMessages.INSUFFICIENT_FUNDS} ${parsed.debitAccount}: has ${debitAcct.balance} ${debitAcct.currency}, needs ${amountNum} ${debitAcct.currency}`,
				debitAccount: debitAcct,
				creditAccount: creditAcct,
			};
		}

		// Validate date format if provided
		if (parsed.executeBy && !isValidDateFormat(parsed.executeBy)) {
			return {
				isValid: false,
				statusCode: PAYMENT_STATUS_CODES.INVALID_DATE_FORMAT,
				statusReason: PaymentMessages.INVALID_DATE_FORMAT,
				debitAccount: debitAcct,
				creditAccount: creditAcct,
			};
		}

		return {
			isValid: true,
			amountNum,
			debitAccount: debitAcct,
			creditAccount: creditAcct,
		};
	}

	return {
		isValid: false,
		statusCode: PAYMENT_STATUS_CODES.MALFORMED,
		statusReason: PaymentMessages.MALFORMED_INSTRUCTION,
	};
}

module.exports = validatePayment;
