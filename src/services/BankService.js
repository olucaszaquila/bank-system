const Account = require("../models/Account");
const accountRepository = require("../repositories/AccountRepository");
const Transaction = require("../models/Transaction");

class BankService {
  createAccount(id, owner) {
    if (accountRepository.findById(id)) {
      throw new Error("Conta já existe");
    }

    const account = new Account(id, owner);

    return accountRepository.save(account);
  }

  deposit(id, amount) {
    const account = accountRepository.findById(id);

    if (!account) {
      throw new Error("Conta não encontrada");
    }

    if (amount <= 0) {
      throw new Error("Valor inválido");
    }

    account.balance += amount;

    account.addTransaction(new Transaction("DEPOSIT", amount));

    return account.balance;
  }

  withdraw(id, amount) {
    const account = accountRepository.findById(id);

    if (!account) {
      throw new Error("Conta não encontrada");
    }

    if (account.balance < amount) {
      throw new Error("Saldo insuficiente");
    }

    account.balance -= amount;

    account.addTransaction(new Transaction("WITHDRAW", amount));

    return account.balance;
  }

  transfer(fromId, toId, amount) {
    const source = accountRepository.findById(fromId);

    const destination = accountRepository.findById(toId);

    if (!source || !destination) {
      throw new Error("Conta não encontrada");
    }

    if (source.balance < amount) {
      throw new Error("Saldo insuficiente");
    }

    source.balance -= amount;

    destination.balance += amount;

    source.addTransaction(new Transaction("TRANSFER_OUT", amount));

    destination.addTransaction(new Transaction("TRANSFER_IN", amount));

    return true;
  }

  getBalance(id) {
    const account = accountRepository.findById(id);

    if (!account) {
      throw new Error("Conta não encontrada");
    }

    return account.balance;
  }

  getStatement(id) {
    const account = accountRepository.findById(id);

    if (!account) {
      throw new Error("Conta não encontrada");
    }

    return account.transactions;
  }
}

module.exports = new BankService();
