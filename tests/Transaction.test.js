const Transaction = require("../src/models/Transaction");

describe("Transaction", () => {
  test("deve criar uma transação", () => {
    const transaction = new Transaction("DEPOSIT", 100);

    expect(transaction.type).toBe("DEPOSIT");

    expect(transaction.amount).toBe(100);

    expect(transaction.date).toBeInstanceOf(Date);
  });
});
