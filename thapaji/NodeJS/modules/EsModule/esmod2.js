//import addd from './esmod.js' no {} if we using export default.
import {add,sub} from './esmod.js'
console.log(add(5,3));
console.log(sub(5,3));
//alternatively , aggregrate method
// import * as math from './esmod.js'
// console.log(math.add(6,8));