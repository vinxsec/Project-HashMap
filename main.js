import { HashMap } from "./hash.map.js";

const map = new HashMap();

console.log("Empty values ([]):", map.values());

map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");
map.set("apple", "red"); // overwrite—should update value to 'red'

console.log("Values array:", map.values());
console.log("Values count matches length():", map.values().length === map.length());