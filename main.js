import { HashMap } from "./hash.map.js";

const map = new HashMap();

map.set("apple", "green");
map.set("dog", "bark");
map.set("god", "reverse");

console.log("Remove 'dog' (true):", map.remove("dog"));
console.log("Has 'dog' after remove (false):", map.has("dog"));
console.log("Get 'dog' after remove (undefined):", map.get("dog"));
console.log("Collided key 'god' still there ('reverse'):", map.get("god"));
console.log("Remove missing key 'banana' (false):", map.remove("banana"));