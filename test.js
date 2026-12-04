import { HashMap } from "./hash.map.js";

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log("Initial length (12):", test.length());
console.log("Initial capacity (16):", test.capacity);
console.log("Initial load (0.75):", test.length() / test.capacity);

// Overwrite existing nodes while at 0.75 load
test.set("apple", "crimson");
test.set("dog", "dark brown");
test.set("lion", "amber");

console.log("After overwrites - length (12):", test.length());
console.log("After overwrites - capacity (16):", test.capacity);
console.log("Overwritten apple value:", test.get("apple"));

// Trigger capacity growth by inserting 'moon'
test.set("moon", "silver");

console.log("After 'moon' - length (13):", test.length());
console.log("After 'moon' - capacity (32):", test.capacity);
console.log("After 'moon' - load:", test.length() / test.capacity);

// Overwrite nodes after expansion
test.set("banana", "bright yellow");
test.set("moon", "pale silver");

console.log("Post-expansion length (13):", test.length());
console.log("Post-expansion capacity (32):", test.capacity);
console.log("Updated banana:", test.get("banana"));
console.log("Updated moon:", test.get("moon"));

// Test remaining methods after expansion
console.log("has('kite') (true):", test.has("kite"));
console.log("has('missing') (false):", test.has("missing"));
console.log("get('missing') (undefined):", test.get("missing"));
console.log("remove('frog') (true):", test.remove("frog"));
console.log("remove('frog') again (false):", test.remove("frog"));
console.log("Length after remove (12):", test.length());
console.log("keys() length (12):", test.keys().length);
console.log("values() length (12):", test.values().length);
console.log("entries() length (12):", test.entries().length);
console.log("Sample entries:", test.entries());

test.clear();
console.log("After clear() - length (0):", test.length());
console.log("After clear() - keys ([]):", test.keys());
console.log("After clear() - values ([]):", test.values());
console.log("After clear() - entries ([]):", test.entries());
console.log("After clear() - capacity preserved (32):", test.capacity);