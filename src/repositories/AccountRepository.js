const accounts = require("../data/accounts");

class AccountRepository {
  save(account) {
    accounts.push(account);
    return account;
  }

  findById(id) {
    return accounts.find((a) => a.id === id);
  }

  findAll() {
    return accounts;
  }

  clear() {
    accounts.length = 0;
  }
}

module.exports = new AccountRepository();
