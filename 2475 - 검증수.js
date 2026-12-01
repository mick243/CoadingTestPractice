const input = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split(/\s+/).map(Number);
const n = input.reduce((acc, num) => acc + num * num, 0);

console.log(n % 10);
