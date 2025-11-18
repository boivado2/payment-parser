const { PaymentMessages } = require('@app-core/messages');
const { PAYMENT_STATUSES, PAYMENT_STATUS_CODES } = require('./contants');
const { isDateInFuture } = require('./validate-date');

function executeTransaction(parsed, debitAccount, creditAccount, amount) {
	// Check if date is in future
	if (parsed.executeBy && isDateInFuture(parsed.executeBy)) {
		return {
			status: PAYMENT_STATUSES.PENDING,
			statusReason: PaymentMessages.TRANSACTION_PENDING,
			statusCode: PAYMENT_STATUS_CODES.PENDING,
			balanceUpdates: null,
		};
	}

	// Execute transaction
	const debitBalanceBefore = debitAccount.balance;
	const creditBalanceBefore = creditAccount.balance;

	return {
		status: PAYMENT_STATUSES.SUCCESSFUL,
		statusReason: PaymentMessages.TRANSACTION_SUCCESSFUL,
		statusCode: PAYMENT_STATUS_CODES.SUCCESSFUL,

		balanceUpdates: {
			[parsed.debitAccount]: {
				balance_before: debitBalanceBefore,
				balance: debitBalanceBefore - amount,
			},
			[parsed.creditAccount]: {
				balance_before: creditBalanceBefore,
				balance: creditBalanceBefore + amount,
			},
		},
	};
}

module.exports = executeTransaction;
