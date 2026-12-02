const [jaehwan, doctor] = require('fs').readFileSync('/dev/stdin').toString().trim().split('\n');

if(jaehwan.length < doctor.length) {
    console.log('no');
} else {
    console.log('go');
}
