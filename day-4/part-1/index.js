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

    let match;
    let sum = 0;

    for (let w = 0; w < payload.length; w++) {
        for (let c = 1; c <= payload[w].length; c++) {
            match = [];
            let flag = 0;

            for (let l = 0; l < payload[w].length; l++) {
                if (payload[w][l] != "?" && match[l % c] == undefined)
                    match[l % c] = payload[w][l];
                else if (payload[w][l] != "?" && match[l % c] != payload[w][l]) {
                    flag = 1;
                    break;
                }
            }
            if (flag == 0) {
                sum += c;
                break;
            }
        }
    }
    console.log("Result:", sum);
});
