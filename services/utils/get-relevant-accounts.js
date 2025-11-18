function getRelevantAccounts(
	accounts,
	debitId,
	creditId,
	balanceUpdates = null
) {
	if (!debitId && !creditId) return [];
	console.log(debitId, creditId, 'debit credit ids');

	const relevantAccounts = [];

	for (let i = 0; i < accounts.length; i++) {
		const acc = accounts[i];
		console.log(acc, 'account loop');
		console.log(acc.id === debitId || acc.id === creditId, 'id match');
		if (acc.id === debitId || acc.id === creditId) {
			const accountData = {
				id: acc.id,
				balance: acc.balance,
				balance_before: acc.balance,
				currency: acc.currency,
			};
			console.log(accountData, 'account data');

			if (balanceUpdates && balanceUpdates[acc.id]) {
				accountData.balance = balanceUpdates[acc.id].balance;
				accountData.balance_before = balanceUpdates[acc.id].balance_before;
			}

			relevantAccounts.push(accountData);
		}
	}
	console.log(relevantAccounts, 'releveant accoutn');

	return relevantAccounts;
}

module.exports = getRelevantAccounts;
