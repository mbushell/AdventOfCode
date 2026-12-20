const file = require("path").basename(__filename);



require('node:fs').readFile(file.replace(".js", ".txt"),
  'utf8', (err, data) => solve2(data.trim())
);

function solve2(data) {
  /* 
          -b      a
        <---- # ---->
        |    /|\    |
      a |   u | v   | b
        |  /  |  \  |
        v #   w   # v
              |
              |
              V
              #
  
     u = (a,  b)
     v = (-b, a)
     w = (a,  b) + (-b, a) = (a - b, b + a)
  */

  const map = data.split("\n").map(line => line.split(""));

  function countSquares(x1, y1) {
    const w = map[0].length;
    const h = map.length;

    let count = 0;
    for (let a = 1; a <= Math.min(w - x1 - 1, h - y1 - 1); a++) {
      for (let b = 0; b <= Math.min(x1, h - y1 - 1, w - y1 - a - 1); b++) {
        if (map[y1 + b][x1 + a] === '#' &&
            map[y1 + a][x1 - b] === '#' && 
            map[y1 + a + b][x1 + (a - b)] === '#')
        {
          count++;
        }
      }
    }
    return count;
  }

  let squares = 0;
  
  for (let j = 0; j < map.length; j++) {
    for (let i = 0; i < map[0].length; i++) {
      if (map[j][i] === '#') {
        squares += countSquares(i, j);
      }
    }
  }

  console.log(squares);

}

function solve1(data)
{
  const map = data.split("\n").map(line => line.split(""));

  function countSquares(x1, y1) {
    let count = 0;
    for (let step = 1; y1 + step < map.length; step++) {
      let x2 = x1 + step;
      let y2 = y1 + step;
      if (map[y1][x1] === '#' && map[y1][x2] === '#' &&
          map[y2][x1] === '#' && map[y2][x2] === '#')
      {
        count++;
      }
    }
    return count;
  }

  let squares = 0;
  
  for (let j = 0; j < map.length; j++) {
    for (let i = 0; i < map[0].length; i++) {
      if (map[j][i] === '#') {
        squares += countSquares(i, j);
      }
    }
  }

  console.log(squares);
}