const { PAYMENT_STATUSES } = require('./contants');
const getRelevantAccounts = require('./get-relevant-accounts');

function createErrorResponse(
	parsed,
	statusCode,
	statusReason,
	accounts,
	debitAccount,
	creditAccount
) {
	return {
		type: parsed.type,
		amount: parsed.amount ? parseInt(parsed.amount, 10) : null,
		currency: parsed.currency,
		debit_account: debitAccount?.id || parsed.debitAccount,
		credit_account: creditAccount?.id || parsed.creditAccount,
		execute_by: parsed.executeBy,
		status: PAYMENT_STATUSES.FAILED,
		status_reason: statusReason,
		status_code: statusCode,
		accounts: getRelevantAccounts(
			accounts,
			debitAccount?.id || parsed.debitAccount,
			creditAccount?.id || parsed.creditAccount
		),
	};
}

module.exports = createErrorResponse;
