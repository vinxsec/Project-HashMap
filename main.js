import { HashMap } from "./hash.map.js";

const map = new HashMap();

console.log("Empty length (0):", map.length());

map.set("apple", "red");
map.set("apple", "green"); // overwrite—should stay 1
map.set("dog", "bark");
map.set("god", "reverse");
console.log("After sets & overwrite (3):", map.length());

map.remove("dog");
console.log("After removing 'dog' (2):", map.length());