import { HashMap } from "./hash.map.js";

const map = new HashMap();

map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");
map.set("empty", "");

console.log("Has 'apple' (true):", map.has("apple"));
console.log("Has 'dog' (true):", map.has("dog"));
console.log("Has 'god' (true):", map.has("god"));
console.log("Has 'empty' with falsy value (true):", map.has("empty"));
console.log("Has 'banana' (false):", map.has("banana"));