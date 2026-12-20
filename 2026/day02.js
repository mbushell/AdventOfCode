const file = require("path").basename(__filename);


require('node:fs').readFile(file.replace(".js", ".txt"),
  'utf8', (err, data) => solve2(data.trim())
);

function solve2(data)
{
  const names = "roygbv";
  const pool = new Map();

  const waypoints = data.split("");
  waypoints.forEach(c => {
    const n = names.indexOf(c);
    pool.set(n, pool.has(n) ? pool.get(n) + 1 : 1);
  });

  let currentWaypoint = 0;
  let distanceTravelled = 0;
  
  for (let i = 0; i < waypoints.length; i++) {
    let step = 6;
    for (let step = 6; step > 0; step--) {
      let nextWaypoint = (currentWaypoint + step) % 6;
      if (pool.has(nextWaypoint) && pool.get(nextWaypoint) > 0) {
        pool.set(nextWaypoint, pool.get(nextWaypoint) - 1);
        distanceTravelled += step;
        currentWaypoint = nextWaypoint;
        break;
      }
    }
  }

  console.log(distanceTravelled);
}

function solve1(data)
{
  const names = "roygbv";
  const directions = data.split("").map(c => names.indexOf(c));

  let currentWaypoint = 0;
  let distanceTravelled = 0;
  directions.forEach(nextWaypoint => {
    const step = ((nextWaypoint + 6) - currentWaypoint) % 6;
    // console.log(`${names.charAt(currentWaypoint)} (${currentWaypoint}) -> ${step} -> ${names.charAt(nextWaypoint)} (${nextWaypoint})`)
    distanceTravelled += step > 0 ? step : 6;
    currentWaypoint = nextWaypoint;
  });
  console.log(distanceTravelled);
}