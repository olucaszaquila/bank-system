class Account {
  constructor(id, owner, balance = 0) {
    this.id = id;

    this.owner = owner;

    this.balance = balance;

    this.transactions = [];
  }

  addTransaction(transaction) {
    this.transactions.push(transaction);
  }
}

module.exports = Account;
