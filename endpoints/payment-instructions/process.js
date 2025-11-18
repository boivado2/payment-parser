const { createHandler } = require('@app-core/server');
const processPayment = require('../../services/payment-instructions');
const { PAYMENT_STATUSES } = require('../../services/utils/contants');

module.exports = createHandler({
	path: '/payment-instructions',
	method: 'post',
	handler: async (rc, helpers) => {
		const { accounts, instruction } = rc.body;
		console.log('Processing payment instruction:', { accounts, instruction });

		// Process the payment instruction
		const result = await processPayment({ accounts, instruction });

		// Determine HTTP status code based on transaction status
		const httpStatus =
			result.status === PAYMENT_STATUSES.FAILED
				? helpers.http_statuses.HTTP_400_BAD_REQUEST
				: helpers.http_statuses.HTTP_200_OK;

		return {
			status: httpStatus,
			data: result,
		};
	},
});
