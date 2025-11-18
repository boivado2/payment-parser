// services/payment-instructions/parse-instruction.js

const { PaymentMessages } = require('@app-core/messages');
const { PAYMENT_STATUS_CODES } = require('./contants');

/**
 * Parses a payment instruction string into structured data
 * @param {string} instruction - The instruction string to parse
 * @returns {Object} Parsed instruction data or error object
 */
function parseInstruction(instruction) {
	if (!instruction || typeof instruction !== 'string') {
		return {
			error: true,
			type: null,
			amount: null,
			currency: null,
			debitAccount: null,
			creditAccount: null,
			executeBy: null,
			statusCode: PAYMENT_STATUS_CODES.MALFORMED,
			statusReason: PaymentMessages.MALFORMED_INSTRUCTION,
		};
	}

	// Trim and normalize whitespace
	const normalized = instruction.trim();

	// Replace multiple spaces with single space
	let cleaned = '';
	let lastWasSpace = false;
	for (let i = 0; i < normalized.length; i++) {
		const char = normalized[i];
		const isSpace =
			char === ' ' || char === '\t' || char === '\n' || char === '\r';
		if (isSpace) {
			if (!lastWasSpace) {
				cleaned += ' ';
				lastWasSpace = true;
			}
		} else {
			cleaned += char;
			lastWasSpace = false;
		}
	}

	const upperInstruction = cleaned.toUpperCase();

	// Determine instruction type
	let type = null;
	if (upperInstruction.indexOf('DEBIT') === 0) {
		type = 'DEBIT';
	} else if (upperInstruction.indexOf('CREDIT') === 0) {
		type = 'CREDIT';
	} else {
		return {
			error: true,
			type: null,
			amount: null,
			currency: null,
			debitAccount: null,
			creditAccount: null,
			executeBy: null,
			statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
			statusReason: PaymentMessages.MISSING_DEBIT_OR_CREDIT,
		};
	}

	// Parse based on type
	let amount = null;
	let currency = null;
	let debitAccount = null;
	let creditAccount = null;
	let executeBy = null;

	if (type === 'DEBIT') {
		// Format: DEBIT [amount] [currency] FROM ACCOUNT [id] FOR CREDIT TO ACCOUNT [id] [ON [date]]

		// Find FROM
		const fromIdx = upperInstruction.indexOf(' FROM ');
		if (fromIdx === -1) {
			return {
				error: true,
				type,
				amount: null,
				currency: null,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
				statusReason: PaymentMessages.MISSING_FROM_KEYWORD,
			};
		}

		// Extract amount and currency (between DEBIT and FROM)
		const amountCurrencyPart = cleaned.substring(5, fromIdx).trim(); // Skip "DEBIT"
		const amountCurrencyTokens = amountCurrencyPart.split(' ');

		if (amountCurrencyTokens.length < 2) {
			return {
				error: true,
				type,
				amount: null,
				currency: null,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MALFORMED,
				statusReason: PaymentMessages.MALFORMED_AMOUNT_CURRENCY,
			};
		}

		[amount, currency] = [
			amountCurrencyTokens[0],
			amountCurrencyTokens[1].toUpperCase(),
		];

		// Find ACCOUNT after FROM
		const fromAccountIdx = upperInstruction.indexOf(' ACCOUNT ', fromIdx);
		if (fromAccountIdx === -1) {
			return {
				error: true,
				type,
				amount,
				currency,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
				statusReason: `${PaymentMessages.MISSING_ACCOUNT_KEYWORD} after FROM`,
			};
		}

		// Find FOR CREDIT TO
		const forCreditToIdx = upperInstruction.indexOf(
			' FOR CREDIT TO ACCOUNT ',
			fromAccountIdx
		);
		if (forCreditToIdx === -1) {
			return {
				error: true,
				type,
				amount,
				currency,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
				statusReason: PaymentMessages.MISSING_FOR_CREDIT_TO,
			};
		}

		// Extract debit account (between ACCOUNT and FOR)
		debitAccount = cleaned.substring(fromAccountIdx + 9, forCreditToIdx).trim();

		// Find credit account
		const creditAccountStartIdx = forCreditToIdx + 23; // Length of " FOR CREDIT TO ACCOUNT "
		let creditAccountEndIdx = cleaned.length;

		// Check for ON clause
		const onIdx = upperInstruction.indexOf(' ON ', creditAccountStartIdx);
		if (onIdx !== -1) {
			creditAccountEndIdx = onIdx;
			executeBy = cleaned.substring(onIdx + 4).trim();
		}

		creditAccount = cleaned
			.substring(creditAccountStartIdx, creditAccountEndIdx)
			.trim();
	} else {
		// CREDIT
		// Format: CREDIT [amount] [currency] TO ACCOUNT [id] FOR DEBIT FROM ACCOUNT [id] [ON [date]]

		// Find TO
		const toIdx = upperInstruction.indexOf(' TO ');
		if (toIdx === -1) {
			return {
				error: true,
				type,
				amount: null,
				currency: null,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
				statusReason: PaymentMessages.MISSING_TO_KEYWORD,
			};
		}

		// Extract amount and currency
		const amountCurrencyPart = cleaned.substring(6, toIdx).trim(); // Skip "CREDIT"
		const amountCurrencyTokens = amountCurrencyPart.split(' ');

		if (amountCurrencyTokens.length < 2) {
			return {
				error: true,
				type,
				amount: null,
				currency: null,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MALFORMED,
				statusReason: PaymentMessages.MALFORMED_AMOUNT_CURRENCY,
			};
		}

		[amount, currency] = [
			amountCurrencyTokens[0],
			amountCurrencyTokens[1].toLocaleUpperCase(),
		];
		// amount = amountCurrencyTokens[0];
		// currency = amountCurrencyTokens[1].toUpperCase();

		// Find ACCOUNT after TO
		const toAccountIdx = upperInstruction.indexOf(' ACCOUNT ', toIdx);
		if (toAccountIdx === -1) {
			return {
				error: true,
				type,
				amount,
				currency,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
				statusReason: `${PaymentMessages.MISSING_ACCOUNT_KEYWORD} after TO`,
			};
		}

		// Find FOR DEBIT FROM
		const forDebitFromIdx = upperInstruction.indexOf(
			' FOR DEBIT FROM ACCOUNT ',
			toAccountIdx
		);
		if (forDebitFromIdx === -1) {
			return {
				error: true,
				type,
				amount,
				currency,
				debitAccount: null,
				creditAccount: null,
				executeBy: null,
				statusCode: PAYMENT_STATUS_CODES.MISSING_KEYWORD,
				statusReason: PaymentMessages.MISSING_FOR_DEBIT_FROM,
			};
		}

		// Extract credit account (between ACCOUNT and FOR)
		creditAccount = cleaned.substring(toAccountIdx + 9, forDebitFromIdx).trim();

		// Find debit account
		const debitAccountStartIdx = forDebitFromIdx + 24; // Length of " FOR DEBIT FROM ACCOUNT "
		let debitAccountEndIdx = cleaned.length;

		// Check for ON clause
		const onIdx = upperInstruction.indexOf(' ON ', debitAccountStartIdx);
		if (onIdx !== -1) {
			debitAccountEndIdx = onIdx;
			executeBy = cleaned.substring(onIdx + 4).trim();
		}

		debitAccount = cleaned
			.substring(debitAccountStartIdx, debitAccountEndIdx)
			.trim();
	}

	return {
		error: false,
		type,
		amount,
		currency,
		debitAccount,
		creditAccount,
		executeBy,
	};
}

module.exports = parseInstruction;
