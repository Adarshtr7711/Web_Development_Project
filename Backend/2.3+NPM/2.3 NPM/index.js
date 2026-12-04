// using "commonjs"
// var generateName = require('sillyname');

// using ECMA "modules"
import generateName from "sillyname";
var sillyName = generateName();

console.log(`My name is ${sillyName}`);

import {randomSuperhero} from 'superheroes';

var superHeroName = randomSuperhero();
console.log(`My super hero name is ${superHeroName}`);
