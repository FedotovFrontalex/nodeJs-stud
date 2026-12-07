const fs = require('fs');

console.log('Init');

setTimeout(() => {
    console.log(performance.now(), 'Timer 0');
}, 0)

setImmediate(() => {
    console.log(performance.now(), 'Immediate');
})

fs.readFile(__filename, () => {
    console.log('File readed');
})

setTimeout(() => {
    for (let i = 0; i < 10000000; i++) {}

    console.log('Done hard operation');
}, 0)

Promise.resolve().then(() => {
    console.log('PROMISE');
})

process.nextTick(() => {
    console.log('TICK');
})

console.log('End');