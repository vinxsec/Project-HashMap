import { HashSet } from "./hash.set.js";

const set = new HashSet();

["apple", "banana", "carrot", "dog", "elephant", "frog", "grape", "hat", "ice cream", "jacket", "kite", "lion"].forEach(
  (item) => set.add(item),
);

set.add("apple"); // duplicate should not increase length or capacity
console.log("At 0.75 - length (12), capacity (16):", set.length(), set.capacity);

set.add("moon"); // triggers resize to 32
console.log("After 'moon' - length (13), capacity (32):", set.length(), set.capacity);
console.log("has('lion') (true), remove('frog') (true):", set.has("lion"), set.remove("frog"));
console.log("keys().length (12):", set.keys().length);

set.clear();
console.log("After clear() - length (0), keys ([]):", set.length(), set.keys());