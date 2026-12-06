import {characters, stillRing} from './characters.mjs';

let localCharacters = characters;

console.log('Initial: ', localCharacters);

localCharacters = stillRing(localCharacters, 'Frodo');

console.log('After still ring: ', localCharacters);