import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
function add(a, b)
{

    return a + b;
}
function sub(a, b){
    return a - b;
}
function dev(a,b){
    return a/b;
}
function mul (a,b){
    return a*b;
}
let num1 = Number(await rl.question("enter first number"));
let num2 = Number(await rl.question("enter second number"));
let operation= await rl.question("enter operation(add/sub/mul/dev): ");
if (operation === "add"){
    console.log(add(a,b));
}
if (operation === "sub"){
    console.log(sub(a,b));
}
if (operation === "dev"){                                           
    console.log(dev(a,b));
}
if (operation === "mul"){
    console.log(mul(a,b));
}
rl.close()
