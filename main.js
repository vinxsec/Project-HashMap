import { HashMap } from "./hash.map.js";

const map = new HashMap();

map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");
console.log("Before clear length (3):", map.length());

map.clear();
console.log("After clear length (0):", map.length());
console.log("Has 'apple' after clear (false):", map.has("apple"));
console.log("Get 'god' after clear (undefined):", map.get("god"));