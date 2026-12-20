const file = require("path").basename(__filename);

require('node:fs').readFile(file.replace(".js", ".txt"),
  'utf8', (err, data) => solve(data.trim())
);

function solve(data)
{
  const numbers = data.split("\n").map(n => Number.parseInt(n));
  const counts = new Map();
  numbers.forEach(n => {
    if (counts.has(n)) {
      counts.set(n, counts.get(n) + 1);
    } else {
      counts.set(n, 0);
    }
  });

  const mostCommon = Array.from(counts.entries()).sort(([m, a], [n, b]) => b - a);  
  console.log(mostCommon[0][0] * mostCommon[1][0] * mostCommon[2][0]);

  const leastCommon = Array.from(counts.entries()).sort(([m, a], [n, b]) => a - b);
  console.log(leastCommon[0][0] * leastCommon[1][0] * leastCommon[2][0]);
}