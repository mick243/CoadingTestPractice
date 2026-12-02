const input = require('fs').readFileSync('/dev/stdin').toString().trim().split(" ").map(Number);

const n = [1, 1, 2, 2, 2, 8];
const result = n.map((a, b) => a - input[b]);

console.log(result.join(" "));

