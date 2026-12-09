const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Enter input (press Enter then Ctrl+D when done):");

let input = "";

rl.on("line", (line) => {
  if (line.trim()) input += line + "\n";
});

rl.on("close", () => {
   const payload = input.trim().split("\n");
    let sumSq = 0;

    for (let i = 0; i < payload.length; i++) {
        for (let j = 0; j < payload[i].length; j++) {
            for (let s = 1; i + s < payload.length && j + s < payload[i].length; s++) {
                if (payload[i][j] == "#" && payload[i + s][j] == "#" && payload[i + s][j + s] == "#" && payload[i][j + s] == "#") sumSq++;
            }
        }
    }

    console.log("Result:", sumSq);
});
