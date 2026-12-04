class Node {
  constructor(key, value, next = null) {
    this.key = key;
    this.value = value;
    this.next = next;
  }
}

class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(this.capacity).fill(null);
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  #insertIntoBuckets(buckets, key, value) {
    const index = this.hash(key);

    if (index < 0 || index >= buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = buckets[index];

    if (!current) {
      buckets[index] = new Node(key, value);
      return;
    }

    while (current) {
      if (current.key === key) {
        current.value = value;
        return;
      }
      if (!current.next) {
        break;
      }
      current = current.next;
    }

    current.next = new Node(key, value);
  }

  #resize() {
    const existingEntries = this.entries();
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null);

    for (const [key, value] of existingEntries) {
      this.#insertIntoBuckets(this.buckets, key, value);
    }
  }

  set(key, value) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];
    while (current) {
      if (current.key === key) {
        current.value = value;
        return;
      }
      current = current.next;
    }

    if (this.length() + 1 > this.capacity * this.loadFactor) {
      this.#resize();
    }

    this.#insertIntoBuckets(this.buckets, key, value);
  }

  get(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];

    while (current) {
      if (current.key === key) {
        return current.value;
      }
      current = current.next;
    }

    return undefined;
  }

  has(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];

    while (current) {
      if (current.key === key) {
        return true;
      }
      current = current.next;
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];
    let previous = null;

    while (current) {
      if (current.key === key) {
        if (previous === null) {
          this.buckets[index] = current.next;
        } else {
          previous.next = current.next;
        }
        return true;
      }
      previous = current;
      current = current.next;
    }

    return false;
  }

  length() {
    let count = 0;

    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];

      while (current) {
        count++;
        current = current.next;
      }
    }

    return count;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null);
  }

  keys() {
    const keyList = [];

    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];

      while (current) {
        keyList.push(current.key);
        current = current.next;
      }
    }

    return keyList;
  }

  values() {
    const valueList = [];

    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];

      while (current) {
        valueList.push(current.value);
        current = current.next;
      }
    }

    return valueList;
  }

  entries() {
    const entryList = [];

    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];

      while (current) {
        entryList.push([current.key, current.value]);
        current = current.next;
      }
    }

    return entryList;
  }
}

export { HashMap };