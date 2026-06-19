class Transaction {
  constructor(type, amount) {
    this.id = Date.now();

    this.type = type;

    this.amount = amount;

    this.date = new Date();
  }
}

module.exports = Transaction;
