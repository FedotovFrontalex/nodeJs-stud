const EventEmmitter = require('events');

const myEmitter = new EventEmmitter();

const logDbConnection = () => {
    console.log('DB Connection');
}

myEmitter.addListener('connected', logDbConnection);
myEmitter.emit('connected');

myEmitter.removeListener('connected', logDbConnection);
// myEmitter.off('connected', logDbConnection);
// myEmitter.removeAllListeners('connected');

myEmitter.emit('connected');

myEmitter.on('msg', (data) => {
    console.log(`Получил ${data}`)
})

myEmitter.prependListener('msg', () => {
    console.log('PREPEND');
})

myEmitter.emit('msg', 'hello')

myEmitter.once('off', () => {
    console.log('Вызывается 1 раз');
})
myEmitter.emit('off');
myEmitter.emit('off');

console.log(myEmitter.getMaxListeners());
myEmitter.setMaxListeners(1);
console.log(myEmitter.getMaxListeners());

console.log(myEmitter.listenerCount('msg'));
console.log(myEmitter.listenerCount('off'));

console.log(myEmitter.listeners('msg'));

console.log(myEmitter.eventNames());

myEmitter.on('error', (err) => {
    console.log(`Произошла ошибка ${err.message}`)
})


myEmitter.emit('error', new Error('boom'))

const target = new EventTarget();

const logTarget = () => {
    console.log('Connected to target');
}

target.addEventListener('connected', logTarget);
target.dispatchEvent(new Event('connected'));