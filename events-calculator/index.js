const main = () => {
    const args = process.argv;
    const EventEmitter = require('events');
    const emitter = new EventEmitter();

    const operation = args[4];

    emitter.on('error', (error) => {
        console.log(error.message);
    })

    if (!['add', 'mult', 'sub', 'divide'].includes(operation)) {
        emitter.emit('error', new Error('invalid operation type'));
        return;
    }

    const firstValue = Number(args[2]);
    const secondValue = Number(args[3]);

     if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
        emitter.emit('error', new Error('Invalid input data'));
        return;
    }

    
    const {add} = require('./add.js');
    const {mult} = require('./multiply.js');
    const {sub} = require('./subtract.js');
    const {divide} = require('./divide.js');
    
    emitter.on('result', (result) => {
        console.log(result);
    })

    emitter.on('add', (a, b) => {
        emitter.emit('result', add(a, b));
    });

    emitter.on('mult', (a, b) => {
        emitter.emit('result', mult(a, b));
    });

    emitter.on('sub', (a, b) => {
        emitter.emit('result', sub(a, b));
    });

    emitter.on('divide', (a, b) => {
        if (b === 0) {
            emitter.emit('error', new Error('divide by zero'));
            return;
        }
        
        emitter.emit('result', divide(a, b));
    });


    emitter.emit(operation, firstValue, secondValue);
}

main();