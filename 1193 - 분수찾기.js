let fs = require('fs');
let input = fs.readFileSync('/dev/stdin').toString().trim();

let line = 0;
while (input > 0) {
  line++;
  input -= line;
}

const position = line + input;

let n = 0;
let m = 0;
if (line % 2 === 1) {
  m = 1;
  n = line;
  for (let i = 0; i < position - 1; i++) { //첫번째 분수일때를 고려해 position -1
    n--;
    m++;
  }
}

if (line % 2 === 0) {
  n = 1;
  m = line;
  for (let i = 0; i < position - 1; i++) {
    m--;
    n++;
  }
}

console.log(`${n}/${m}`);
