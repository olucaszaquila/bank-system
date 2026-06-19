const BankService = require("../src/services/BankService.js");
const accountRepository = require("../src/repositories/AccountRepository.js");

describe("BankService", () => {
  beforeEach(() => {
    // limpa contas antes de cada teste
    accountRepository.clear();
  });

  describe("Criar conta", () => {
    test("deve criar uma conta com sucesso", () => {
      const account = BankService.createAccount(1, "Lucas");

      expect(account.id).toBe(1);

      expect(account.owner).toBe("Lucas");

      expect(account.balance).toBe(0);
    });

    test("não deve criar conta duplicada", () => {
      BankService.createAccount(1, "Lucas");

      expect(() => {
        BankService.createAccount(1, "Lucas");
      }).toThrow("Conta já existe");
    });
  });

  describe("Deposito", () => {
    test("deve adicionar dinheiro na conta", () => {
      BankService.createAccount(1, "Lucas");

      const balance = BankService.deposit(1, 500);

      expect(balance).toBe(500);

      expect(BankService.getBalance(1)).toBe(500);
    });

    test("não deve permitir deposito negativo", () => {
      BankService.createAccount(1, "Lucas");

      expect(() => {
        BankService.deposit(1, -100);
      }).toThrow("Valor inválido");
    });

    test("não deve depositar em conta inexistente", () => {
      expect(() => {
        BankService.deposit(99, 100);
      }).toThrow("Conta não encontrada");
    });
  });

  describe("Saque", () => {
    test("deve retirar dinheiro da conta", () => {
      BankService.createAccount(1, "Lucas");

      BankService.deposit(1, 1000);

      const balance = BankService.withdraw(1, 300);

      expect(balance).toBe(700);
    });

    test("não deve sacar mais dinheiro que o saldo", () => {
      BankService.createAccount(1, "Lucas");

      BankService.deposit(1, 100);

      expect(() => {
        BankService.withdraw(1, 200);
      }).toThrow("Saldo insuficiente");
    });

    test("não deve sacar de conta inexistente", () => {
      expect(() => {
        BankService.withdraw(10, 100);
      }).toThrow("Conta não encontrada");
    });
  });

  describe("Transferência", () => {
    test("deve transferir dinheiro entre contas", () => {
      BankService.createAccount(1, "Lucas");

      BankService.createAccount(2, "Maria");

      BankService.deposit(1, 1000);

      const result = BankService.transfer(1, 2, 300);

      expect(result).toBe(true);

      expect(BankService.getBalance(1)).toBe(700);

      expect(BankService.getBalance(2)).toBe(300);
    });

    test("não deve transferir sem saldo", () => {
      BankService.createAccount(1, "Lucas");

      BankService.createAccount(2, "Maria");

      expect(() => {
        BankService.transfer(1, 2, 500);
      }).toThrow("Saldo insuficiente");
    });

    test("não deve transferir para conta inexistente", () => {
      BankService.createAccount(1, "Lucas");

      BankService.deposit(1, 500);

      expect(() => {
        BankService.transfer(1, 99, 100);
      }).toThrow("Conta não encontrada");
    });
  });

  describe("Saldo", () => {
    test("deve retornar saldo da conta", () => {
      BankService.createAccount(1, "Lucas");

      BankService.deposit(1, 800);

      const balance = BankService.getBalance(1);

      expect(balance).toBe(800);
    });

    test("não deve buscar saldo de conta inexistente", () => {
      expect(() => {
        BankService.getBalance(99);
      }).toThrow("Conta não encontrada");
    });
  });

  describe("Extrato", () => {
    beforeEach(() => {
      accountRepository.clear();
    });

    test("deve gerar histórico de deposito", () => {
      BankService.createAccount(1, "Lucas");

      BankService.deposit(1, 500);

      const statement = BankService.getStatement(1);

      expect(statement).toHaveLength(1);

      expect(statement[0].type).toBe("DEPOSIT");

      expect(statement[0].amount).toBe(500);
    });

    test("deve gerar histórico de saque", () => {
      BankService.createAccount(1, "Lucas");

      BankService.deposit(1, 500);

      BankService.withdraw(1, 200);

      const statement = BankService.getStatement(1);

      expect(statement).toHaveLength(2);

      expect(statement[1].type).toBe("WITHDRAW");
    });

    test("deve registrar transferencia", () => {
      BankService.createAccount(1, "Lucas");

      BankService.createAccount(2, "Maria");

      BankService.deposit(1, 1000);

      BankService.transfer(1, 2, 300);

      const lucas = BankService.getStatement(1);

      const maria = BankService.getStatement(2);

      expect(lucas[1].type).toBe("TRANSFER_OUT");

      expect(maria[0].type).toBe("TRANSFER_IN");
    });
  });
});
