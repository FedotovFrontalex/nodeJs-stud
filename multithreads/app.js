/*
    Сравнение однопоточного выполнения алгоритма с многопоточным.
    На 300000 элементов fork медленнее работает за счет создания новых процессов и передачи массивов в процессы
*/

const {performance, PerformanceObserver} = require('perf_hooks');
const {fork} = require('child_process');
const {generator, splitArray} = require('./generator');
const {divideCount} = require('./divideCount');
const os = require('os');
const path = require('path');

const performanceObserver = new PerformanceObserver((items) => {
    items.getEntries().forEach((entry) => {
        console.log(`${entry.name}: ${entry.duration}`);
    })
})

performanceObserver.observe({entryTypes: ['measure']});

const main = () => {
    const arr = generator();

    performance.mark('start simple');
    const count = divideCount(arr);
    performance.mark('end simple');
    performance.measure('simple', 'start simple', 'end simple');

    const forkArr = splitArray(arr, os.cpus().length);

    performance.mark('fork start');
    let result = 0;
    let forksCount = 0;

    forkArr.forEach((item) => {
        const forkProcess = fork(path.join(__dirname, 'fork.js'));
        forksCount++;
        forkProcess.send(item);

        forkProcess.on('message', (msg) => {
            forksCount--;
            result += msg;

            if (forksCount === 0) {
                performance.mark('fork end');
                performance.measure('fork', 'fork start', 'fork end');
                console.log(result);
            }
            
        })
    })

    console.log(count); 
}

main();