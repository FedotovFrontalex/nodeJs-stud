const perf_hooks = require('perf_hooks');

test = perf_hooks.performance.timerify(test);

const performanseObserver = new perf_hooks.PerformanceObserver((items, observer) => {
    console.log(items.getEntries());
    const entry = items.getEntriesByName('slow').pop();
    console.log(`${entry.name}: ${entry.duration}`);
    observer.disconnect();
})

performanseObserver.observe({entryTypes: ['measure', 'function']})

function test() {
    const arr = [];

    for (let i = 0; i < 10000000; i++) {
        arr.push(i * i);
    }
}

const slow = () => {
    performance.mark('start');

    const arr = [];
    for (let i = 0; i < 10000000; i++) {
        arr.push(i * i);
    }

    performance.mark('end');
    performance.measure('slow', 'start', 'end');
    // console.log(performance.getEntriesByName('slow'));
}

slow();
test();