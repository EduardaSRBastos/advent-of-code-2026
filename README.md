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

## Other years

[2025 - JavaScript](https://github.com/EduardaSRBastos/advent-of-code-2025)

[2024 - Dataweave](https://github.com/EduardaSRBastos/advent-of-code-2024)

‎<h2 align="right">[▲](#advent-of-code-2026---javascript-edition)</h2>
