import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

let name = await rl.question("enter your name");
let age = await rl.question("enter age");

console.log(name);
console.log(age);
rl.close();
