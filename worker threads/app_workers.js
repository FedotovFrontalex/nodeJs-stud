const {Worker} = require('worker_threads');

const compute = (array) => {
    return new Promise((res, rej) => {
        const worker = new Worker('./worker.js', {
            workerData: {
                array,
            }
        });

        worker.on('message', (msg) => {
            console.log(worker.threadId);
            res(msg);
        })

        worker.on('error', (err) => {
            rej(err);
        })

        worker.on('exit', () => {
            console.log('Завершил работу');
        })
    })
}

const main = async () => {
    performance.mark('start');

    try {
        const result = await Promise.all([
            compute([25, 11, 142, 98, 47, 154]),
            compute([25, 11, 142, 98, 47, 154]),
            compute([25, 11, 142, 98, 47, 154]),
            compute([25, 11, 142, 98, 47, 154]),
        ])

        console.log(result)
    } catch (e) {
        console.log(e.message);
    }

    

    performance.mark('end');
    performance.measure('main', 'start', 'end');
    console.log(performance.getEntriesByName('main').pop());
}

main();