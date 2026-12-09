<div align="center">

# [Advent of Code 2026](https://adventofcode.com/2026) - JavaScript Edition

</div>

## Table of Contents

| Day 1                              | Day 2                              | Day 3                              | Day 4                               | Day 5                               | Day 6                               |
| ---------------------------------- | ---------------------------------- | ---------------------------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- |
| <p align="center">[⭐](#day-1)</p> | <p align="center">[⭐](#day-2)</p> | <p align="center">[⭐](#day-3)</p> | <p align="center">[⭐](#day-4)</p>  | <p align="center">[⭐](#day-5)</p>  | <p align="center">[⭐](#day-6)</p>  |
| **Day 7**                          | **Day 8**                          | **Day 9**                          | **Day 10**                          | **Day 11**                          | **Day 12**                          |
| <p align="center">[⭐](#day-7)</p> | <p align="center">[⭐](#day-8)</p> | <p align="center">[⭐](#day-9)</p> | <p align="center">[⭐](#day-10)</p> | <p align="center">[⭐](#day-11)</p> | <p align="center">[⭐](#day-12)</p> |

<br>

## ⭐Day 1

### [Part 1](https://onecompiler.com/javascript/45b2b9gxc)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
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

  let sortedGroup = groups.sort((a, b) => b.length - a.length).map((a) => a[0]);
  let mult3 = sortedGroup.slice(0, 3).reduce((a, b) => a * b);

  console.log("Result:", mult3);
});
```

</details>

### [Part 2](https://onecompiler.com/javascript/45b2bebt6)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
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
```

</details>

<br>

## ⭐Day 2

### [Part 1](https://onecompiler.com/javascript/45bdpfhsb)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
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

```

</details>

### [Part 2](https://onecompiler.com/javascript/45bdqzpje)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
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

```

</details>

<br>

## ⭐Day 3

### [Part 1](https://onecompiler.com/javascript/45bm9kwxp)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
    input += chunk;
});

process.stdin.on("end", () => {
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
```

</details>

### [Part 2](https://onecompiler.com/javascript/45bm8g2wq)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
    input += chunk;
});

process.stdin.on("end", () => {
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
```

</details>

<br>

## ⭐Day 4

### [Part 1](https://onecompiler.com/javascript/45bmvwadh)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
    input += chunk;
});

process.stdin.on("end", () => {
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
```

</details>

### [Part 2](https://onecompiler.com/javascript/45bmwdr4n)

<details>
  <summary>Code</summary>

```javascript
let input = "";

process.stdin.on("data", (chunk) => {
    input += chunk;
});

process.stdin.on("end", () => {
    const payload = input.trim().split("\n").join("");

    let match;
    let sum = 0;

    for (let c = 1; c <= payload.length; c++) {
        match = [];
        let flag = 0;

        for (let l = 0; l < payload.length; l++) {
            if (payload[l] != "?" && match[l % c] == undefined)
                match[l % c] = payload[l];
            else if (payload[l] != "?" && match[l % c] != payload[l]) {
                flag = 1;
                break;
            }
        }
        if (flag == 0) {
            sum += c;
            break;
        }
    }
    console.log("Result:", sum);
});
```

</details>

<br>

## Other years

[2025 - JavaScript](https://github.com/EduardaSRBastos/advent-of-code-2025)

[2024 - Dataweave](https://github.com/EduardaSRBastos/advent-of-code-2024)

‎<h2 align="right">[▲](#advent-of-code-2026---javascript-edition)</h2>
