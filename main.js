import { HashMap } from "./hash.map.js";

const map = new HashMap();

console.log("Empty entries ([]):", map.entries());

map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");
map.set("apple", "red"); // overwrite—should update pair to ['apple', 'red']

console.log("Entries array:", map.entries());
console.log("Entries count matches length():", map.entries().length === map.length());