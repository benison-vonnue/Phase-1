// Task 1 (40 min) - Access Modifiers & Parameter Properties
// 656. Convert BankAccount to TypeScript: balance is private, accountNumber is readonly, owner is
// public
// 657. Use parameter properties: constructor(private balance: number, public readonly owner: string) -
// no separate property declarations
// 658. Add protected transfer(amount: number) that SavingsAccount can call but external code cannot
// 659. Add a #hashPrivate field - show the difference between TypeScript private and JS #private in
// compiled output

class BankAccount {
  readonly #accountNumber: number;
  constructor(
    private balance: number,
    public readonly owner: string,
  ) {
    this.#accountNumber = Math.floor(100000000 + Math.random() * 900000000);
  }
  getBalance() {
    return this.balance;
  }
  setBalance(newBalance: number) {
    this.balance = newBalance;
  }
}

class SavingAccout extends BankAccount {
  protected tranfer(amount: number) {
    this.setBalance(this.getBalance() - amount);
  }
}
