import { HashMap } from "./hash.map.js";

const map = new HashMap();

// 1. Empty bucket insert + overwrite
map.set("apple", "red");
map.set("apple", "green");
console.log("1. Overwrite check (should be 'green'):", map.buckets[map.hash("apple")]);

// 2. Collision check (different keys hashing to the same bucket)
map.set("dog", "bark");
map.set("god", "reverse");
console.log("2. Collision check (should have 'dog' -> 'god'):", map.buckets[map.hash("dog")]);

// 3. Another fresh bucket insert
map.set("banana", "yellow");
console.log("3. New bucket check ('banana'):", map.buckets[map.hash("banana")]);