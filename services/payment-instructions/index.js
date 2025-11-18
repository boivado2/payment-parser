const getRelevantAccounts = require('../utils/get-relevant-accounts');
const parseInstruction = require('../utils/parse-instruction');
const validatePayment = require('../utils/validate-payment');
const executeTransaction = require('../utils/execute-transaction');
const createErrorResponse = require('../utils/create-error-response');
const { PAYMENT_STATUSES } = require('../utils/contants');

module.exports = async ({ accounts, instruction }) => {
	const parsed = parseInstruction(instruction);

	console.log('Parsed instruction:', parsed);
	if (parsed.error && parsed.type === null) {
		return {
			type: null,
			amount: null,
			currency: null,
			debit_account: null,
			credit_account: null,
			execute_by: null,
			status: PAYMENT_STATUSES.FAILED,
			status_reason: parsed.statusReason,
			status_code: parsed.statusCode,
			accounts: [],
		};
	}

	if (parsed.error) {
		return createErrorResponse(
			parsed,
			parsed.statusCode,
			parsed.statusReason,
			accounts
		);
	}

	const validation = validatePayment(parsed, accounts);
	if (!validation.isValid) {
		return createErrorResponse(
			parsed,
			validation.statusCode,
			validation.statusReason,
			accounts,
			validation.debitAccount,
			validation.creditAccount
		);
	}

	console.log('Validation passed', validation);

	const result = executeTransaction(
		parsed,
		validation.debitAccount,
		validation.creditAccount,
		parseInt(parsed.amount, 10)
	);

	console.log(result);
	return {
		type: parsed.type,
		amount: validation.amountNum,
		currency: parsed.currency,
		debit_account: parsed.debitAccount,
		credit_account: parsed.creditAccount,
		execute_by: parsed.executeBy,
		status: result.status,
		status_reason: result.statusReason,
		status_code: result.statusCode,
		accounts: getRelevantAccounts(
			accounts,
			parsed.debitAccount,
			parsed.creditAccount,
			result.balanceUpdates
		),
	};
};
