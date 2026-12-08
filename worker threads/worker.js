const {parentPort, workerData} = require('worker_threads');
const factorial = require('./factorial');

const compute = ({array}) => {
    const arr = [];
    
    for (let i = 0; i < Math.sqrt(Number.MAX_SAFE_INTEGER); i++) {
        arr.push(i * i);
    }

    return array.map(factorial);
}

parentPort.postMessage(compute(workerData))