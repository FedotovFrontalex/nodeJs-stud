const start = performance.now();

// setTimeout(() => {
//     console.log(performance.now() - start);
//     console.log('Прошла секунда');
// }, 1000);


// const myFunction = (arg) => {
//     console.log(`Аргумент => ${arg}`);
// }

// setTimeout(myFunction, 1500, 'argument');

// const timer = setTimeout(() => {
//     console.log('BOOM');
// }, 5000);

// setTimeout(() => {
//     clearTimeout(timer);
//     console.log('cancel boom');
// }, 1000)

// const intervalId = setInterval(() => {
//     console.log(performance.now() - start);
// }, 1000)

// setTimeout(() => {
//     clearInterval(intervalId);
//     console.log('cancel interval');
// }, 5100)

// console.log('Перед');
// setImmediate(() => {
//     console.log('После всего');
// })
// console.log('После');

const timer = setTimeout(() => {
    console.log('BOOM');
}, 5000);

timer.unref();

setImmediate(() => {
    timer.ref();
})