import { HashMap } from "./hash.map.js";

const map = new HashMap();

map.set("apple", "red");
map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");

console.log("Existing key ('apple'):", map.get("apple")); // 'green'
console.log("Collision key 1 ('dog'):", map.get("dog")); // 'bark'
console.log("Collision key 2 ('god'):", map.get("god")); // 'reverse'
console.log("Missing key ('banana'):", map.get("banana")); // undefined