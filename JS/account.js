

import { SafeAccount, ABC_Bank } from "./oop";

const acc = new SafeAccount("Mike");
acc.deposit(500);
console.log(`${ABC_Bank}: ${acc.owner} has ${acc.balance}`)