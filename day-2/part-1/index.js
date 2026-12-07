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
  const payload = input.trim().split("");
  const pattern = "roygbv";
  let waypoints = pattern.repeat(payload.length * 2).split("");
  waypoints = waypoints.slice(1);
  let pos = [];

  for (let i = 0; i < payload.length; i++) {
    const fun = waypoints.indexOf(payload[i]) + 1;
    pos.push(fun);
    waypoints = waypoints.slice(fun);
  }

  console.log("Result:", pos.reduce((a, c) => a + c));
});
