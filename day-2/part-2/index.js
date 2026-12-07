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
  const total = payload.length;

  for (let i = 0; i < total; i++) {
    for (let j = 5; j >= 0; j--) {
      const fun = payload.indexOf(waypoints[j]);

      if (fun != -1) {
        pos.push(j + 1);
        waypoints = waypoints.slice(j + 1);
        payload.splice(fun, 1);
        break;
      }
    }
  }

  console.log("Result:", pos.reduce((a, c) => a + c));
});
