const file = require("path").basename(__filename);


require('node:fs').readFile(file.replace(".js", ".txt"),
  'utf8', (err, data) => solve2(data.trim())
);

function solve2(data)
{
  solve1(data.replace(/\n/g, ""));
}

function test(barcode, len) {
  const chrs = new Array(len);
  for (let i = 0; i < chrs.length; i++) {
    for (let j = i; j < barcode.length; j += len) {
      if ((chrs[i] = barcode[j]) !== '?') {
        break;
      }
    }
  }
  for (let i = 0; i < barcode.length; i++) {
    if (barcode[i] !== '?' && barcode[i] !== chrs[i % chrs.length]) {
      return false;
    }
  }
  return true;
}

function solve1(data)
{
  const barcodes = data.split("\n");
  let sum = 0;
  barcodes.forEach(barcode => {
    for (let len = 1; len < barcode.length + 1; len++) {
      if (test(barcode, len)) {
        sum += len;
        return;
      }
    }
  });
  console.log(sum);
}