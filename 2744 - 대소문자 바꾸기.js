const input = require('fs').readFileSync('/dev/stdin').toString().trim();

let result = "";
for (const char of input) {
    if (char === char.toUpperCase()) {
        result += char.toLowerCase();
    } else {
        result += char.toUpperCase();
    }
}

console.log(result);
