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
          for (let di = 0; di < payload.length; di++) {
              for (let dj = 1; dj < payload[i].length; dj++) {
                  if (i + di + dj < payload.length && j + dj < payload[i].length && j - di >= 0 &&
                      payload[i + di][j + dj] == "#" && payload[i][j] == "#" &&
                      payload[i + dj][j - di] == "#" && payload[i + di + dj][j - di + dj] == "#")
                      sumSq++;
              }
          }
      }
  }

  console.log("Result:", sumSq);
});
