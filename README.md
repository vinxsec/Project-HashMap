# HashMap & HashSet project for TOP

An implementation of a **HashMap** data structure and an extra-credit **HashSet** built with ES modules in JavaScript, featuring linked-list separate chaining, per-iteration modular hashing, and automatic capacity doubling with re-hashing. Just raw architecture thing.

## Architecture & Design

- **Initial Capacity & Load Factor**: Starts with `capacity = 16` and `loadFactor = 0.75`, initializing an array of `16` buckets (`null`).
- **Per-Iteration Modular Hashing (`hash(key)`)**: Computes a hash code for string keys using prime `31` and applies `% this.capacity` on every character iteration to stay within bucket bounds and prevent integer overflow on long keys. Keys are hashed to bucket indices rather than used directly to index buckets.
- **Collision Handling vs. Updates**: Distinct keys hashing to the same bucket index form a linked-list chain without overwriting one another, whereas setting an existing key updates its stored value in place.
- **Dynamic Growth & Re-hashing**: When adding a new key would push the load above `capacity * loadFactor`, `capacity` doubles (`capacity *= 2`), new buckets are allocated, and existing entries are re-hashed and re-inserted under the new capacity.
- **Non-Guaranteed Retrieval Order**: Because entries are distributed across buckets via modular hashing and re-hashed on resize, `keys()`, `values()`, and `entries()` do not preserve insertion order.

## API Reference

### `HashMap` (`hash.map.js`)

- `hash(key)` — Produces a bucket index in `[0, capacity - 1]` for a string key.
- `set(key, value)` — Inserts a new key-value pair (growing capacity when needed) or overwrites the value of an existing key.
- `get(key)` — Returns the value associated with `key`, or `undefined` if not found.
- `has(key)` — Returns `true` if `key` is present in the hash map, otherwise `false`.
- `remove(key)` — Removes the entry for `key` and returns `true`, or returns `false` if absent.
- `length()` — Returns the total number of stored keys.
- `clear()` — Removes all entries while preserving the current `capacity`.
- `keys()` — Returns an array of all keys.
- `values()` — Returns an array of all values.
- `entries()` — Returns an array of `[key, value]` pairs.

### `HashSet` (`hash.set.js`)

A key-only variant of `HashMap` (no stored values) with `capacity = 16`, `loadFactor = 0.75`, collision chaining, and capacity doubling with re-hashing:

- `hash(key)` — Produces a bucket index for a string key.
- `add(key)` — Adds `key` if not already present (triggering resize when needed); ignores duplicates.
- `has(key)` — Returns `true` if `key` is in the set, otherwise `false`.
- `remove(key)` — Removes `key` and returns `true`, or returns `false` if absent.
- `length()` — Returns the number of keys stored in the set.
- `clear()` — Removes all keys while preserving the current `capacity`.
- `keys()` — Returns an array of all keys in the set.

## Project Files

- `hash.map.js` — `Node` and `HashMap` class implementation exported as an ES module.
- `hash.set.js` — `SetNode` and `HashSet` extra-credit implementation exported as an ES module.
- `test.js` — Test script covering initial population (`0.75` load), overwrites at capacity, resizing on `'moon'`, post-expansion overwrites, and all `HashMap` methods including `clear()`.
- `main.js` — Scratch script used during incremental method development.
- `README.md` — Project documentation.

## Running the Tests

Run the test script directly from the project root with Node.js:

```bash
node test.js