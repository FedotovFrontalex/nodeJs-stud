const main = () => {
    const args = process.argv;

    const operation = args[4];
    const firstValue = Number(args[2]);
    const secondValue = Number(args[3]);

    if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
        console.log('Invalid input data');
        return;
    }

    switch(operation) {
        case 'add':
            const {add} = require('./add.js');
            console.log(add(firstValue, secondValue));
            break;
        case 'mult':
            const {mult} = require('./multiply.js');
            console.log(mult(firstValue, secondValue));
            break;
        default:
            console.log('Invalid operations type');
    }
}

main();