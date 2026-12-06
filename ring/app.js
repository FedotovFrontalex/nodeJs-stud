const {characters, stillRing} = require('./characters.js');
let localCharacters = characters;

console.log('Initial: ', localCharacters);

localCharacters = stillRing(localCharacters, 'Frodo');

console.log('After still ring: ', localCharacters);