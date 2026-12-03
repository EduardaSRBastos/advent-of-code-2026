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

  let groups = Object.values(
    payload.reduce(
      (prev, current) => ({
        ...prev,
        [current]: [...(prev[current] || []), current],
      }),
      {},
    ),
  );

  let sortedGroup = groups.sort((a, b) => a.length - b.length).map((a) => a[0]);
  let mult3 = sortedGroup.slice(0, 3).reduce((a, b) => a * b);

  console.log("Result:", mult3);
});
