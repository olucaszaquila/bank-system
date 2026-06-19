const bankService = require("./services/BankService");

bankService.createAccount(1, "Lucas");
bankService.createAccount(2, "Maria");

bankService.deposit(1, 1000);

bankService.transfer(1, 2, 250);

console.log(
    "Saldo Lucas:",
    bankService.getBalance(1)
);

console.log(
    "Saldo Maria:",
    bankService.getBalance(2)
);