import { HashMap } from "./hash.map.js";

const map = new HashMap();

console.log("Empty keys ([]):", map.keys());

map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");
map.set("apple", "red"); // overwrite—key shouldn't duplicate

console.log("Keys array:", map.keys());
console.log("Keys count matches length():", map.keys().length === map.length());