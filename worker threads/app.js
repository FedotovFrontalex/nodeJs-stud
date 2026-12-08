const factorial = require('./factorial');

const compute = (array) => {
    const arr = [];
    
    for (let i = 0; i < Math.sqrt(Number.MAX_SAFE_INTEGER); i++) {
        arr.push(i * i);
    }

    return array.map(factorial);
}

const main = () => {
    performance.mark('start');

    const result = [
        compute([25, 11, 142, 98, 47, 154]),
        compute([25, 11, 142, 98, 47, 154]),
        compute([25, 11, 142, 98, 47, 154]),
        compute([25, 11, 142, 98, 47, 154]),
    ]

    console.log(result)

    performance.mark('end');
    performance.measure('main', 'start', 'end');
    console.log(performance.getEntriesByName('main').pop());
}

main();