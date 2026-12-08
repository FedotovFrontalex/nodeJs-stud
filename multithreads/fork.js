const {divideCount} = require('./divideCount');

const compute = (arr) => {
    return divideCount(arr);
}

process.on('message', (msg) => {
    process.send(compute(msg));
    process.disconnect();
})