import readline from "node:readline";
import rlp from "node:readline/promises";

const rl = rlp.createInterface({ input: process.stdin, output: process.stdout });
process.stdin.on('keypress', (key) => console.log(key))
for (let i = 0; i < 2; i++) {
  console.log(" title:  T");
  console.log(" source: S");
  await rl.question("> ");
  readline.moveCursor(process.stdout, 0, -3);
  readline.clearScreenDown(process.stdout);
}
console.log("done");
rl.close();
