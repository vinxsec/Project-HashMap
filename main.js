import { HashMap } from "./hash.map.js";

const map = new HashMap();

console.log(map.hash("apple"));
console.log(map.hash("banana"));
console.log(map.hash("dog"));
console.log(map.hash("god"));
console.log(map.hash("a very long string key to check modulo inside loop"));