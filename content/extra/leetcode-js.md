# More interview questions

## What is the time complexity of common JavaScript array and object operations?

`arr[i]` and `push`/`pop` are O(1); `shift`/`unshift` are **O(n)** (elements move); `indexOf`/`includes`/`find` are O(n); `slice`, `concat`, `map`, `filter` and the spread `[...a]` are O(n); `sort` is O(n log n); `Map`/`Set`/object property get, set and `has` are O(1) on average; `delete` on objects can slow them down. Knowing these tells you when a "simple" `shift()` inside a loop quietly makes your solution O(n²).

## Why does `[10, 9, 1].sort()` return `[1, 10, 9]`?

Without a comparator, `sort()` converts items to **strings** and compares them lexicographically ("10" < "9"). Pass a comparator for numbers: `arr.sort((a, b) => a - b)`. The comparator must return a negative, zero or positive number; returning a boolean is a classic bug. Modern engines use a **stable** sort (equal items keep their order).

## Map vs plain object: when do you use each?

Use **`Map`** when keys are not strings (objects, numbers), when you add and remove keys often, when you need **insertion order** and `size`, or when keys are user-provided (no prototype issues like `__proto__`). Use a plain object for fixed, known shapes and JSON. `Map` also iterates predictably and is usually faster for frequent additions and deletions.

## How do you implement an efficient queue in JavaScript?

`Array.shift()` is O(n), so for big BFS queues use an **index pointer** (`queue[head++]`) and clear later, a **linked list**, or two stacks. With a head index, dequeue is O(1) and memory can be reclaimed periodically. For a priority queue implement a **binary heap** (JavaScript has none built in).

## Why is `0.1 + 0.2 !== 0.3` and how do you compare decimals?

JavaScript numbers are **IEEE-754 double-precision floats**, so many decimals cannot be represented exactly (`0.1 + 0.2 = 0.30000000000000004`). Compare with a tolerance (`Math.abs(a - b) < Number.EPSILON`), work in **integers** (cents instead of dollars), or use a decimal library. For integers beyond 2^53 use **`BigInt`** (`123n`), and remember you cannot mix `BigInt` and `Number` without conversion.

## How deep can recursion go in JavaScript, and what do you do about it?

The call stack is limited (roughly 10,000 to 15,000 frames depending on the engine); beyond that you get **`RangeError: Maximum call stack size exceeded`**. JavaScript engines generally do **not** optimise tail calls. Convert deep recursion to an **explicit stack** or loop, use **memoisation** to avoid repeated calls, or process in batches. Typical culprits are DFS on large graphs and naive recursive Fibonacci.

## What is the difference between a shallow and a deep copy, and how do you make each?

A shallow copy copies the top level only; nested objects are still **shared**: `{ ...obj }`, `Object.assign({}, obj)`, `arr.slice()`, `[...arr]`. A **deep copy** duplicates everything: `structuredClone(value)` (handles Dates, Maps, Sets, cycles; not functions) or a custom recursive clone. `JSON.parse(JSON.stringify(x))` loses `undefined`, functions, Dates and fails on cycles.

## What does `==` do differently from `===`?

`===` compares value and type with no conversion. `==` **coerces** types first (`"5" == 5` is true, `null == undefined` is true, `[] == false` is true), which creates surprising results. Use `===` by default; the only common deliberate use of `==` is `x == null` to test for both `null` and `undefined`.

## How do you remove duplicates from an array, and what is the complexity?

`[...new Set(arr)]` is O(n) and keeps the first occurrence order. For objects, dedupe by a key with a `Map` (`new Map(items.map(i => [i.id, i])).values()`). A nested loop or `filter` with `indexOf` is O(n²). If the array is sorted, a single pass comparing neighbours is O(n) with O(1) extra space.

## What are closures and how do they show up in coding problems?

A closure is a function that **remembers the variables of the scope where it was created**. In interviews you use them for counters and memoisation (`memoize(fn)` keeps a cache), `once`, `debounce`/`throttle` (a private timer), module patterns and iterators. The classic bug: `var` in a loop shares one variable (all callbacks see the final value); `let` creates a **new binding per iteration**.

## How do you sort objects by several keys, and keep it stable?

```javascript
people.sort((a, b) =>
  a.lastName.localeCompare(b.lastName) ||   // first key
  a.age - b.age                              // tie-break
);
```

`||` falls through to the next comparison when the first returns 0. Use `localeCompare` for text (handles accents), and remember `sort` mutates the array: copy first (`[...people].sort(...)` or `toSorted`) if you need the original.

## What is the sliding window pattern, and when do you use it?

Use a **sliding window** for problems about a **contiguous subarray or substring** (longest, shortest, maximum sum, at most K distinct). Keep two pointers, `left` and `right`, that mark a window. Move `right` to grow it, and move `left` to shrink it when the window becomes invalid. Each element enters and leaves once, so the time is **O(n)** instead of O(n²).

```js
// Longest substring without repeating characters
function longestUnique(s) {
  const seen = new Map();            // char -> last index
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right]) && seen.get(s[right]) >= left) left = seen.get(s[right]) + 1;
    seen.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
console.log(longestUnique('abcabcbb'), longestUnique('bbbbb'), longestUnique('pwwkew'));   // 3 1 3

// Fixed-size window: max sum of any k consecutive numbers
function maxSumK(a, k) {
  let sum = a.slice(0, k).reduce((x, y) => x + y, 0), best = sum;
  for (let i = k; i < a.length; i++) { sum += a[i] - a[i - k]; best = Math.max(best, sum); }
  return best;
}
console.log(maxSumK([2, 1, 5, 1, 3, 2], 3));   // 9
```

Clue words: "subarray", "substring", "consecutive", "at most/at least K". Edge cases: empty input, `k` larger than the array, and all elements the same.

## What is the two pointers pattern?

**Two pointers** uses two indexes that move through the data under a rule, replacing a nested loop with one pass (**O(n)**, often O(1) extra space). Common forms:

- **Opposite ends** on a **sorted** array: if the sum is too small move `left` right; if too big move `right` left.
- **Fast and slow** pointers: find the middle of a linked list or detect a cycle.
- **Read and write** pointers: remove duplicates in place.

```js
// Pair that sums to a target in a SORTED array
function twoSumSorted(a, target) {
  let l = 0, r = a.length - 1;
  while (l < r) {
    const s = a[l] + a[r];
    if (s === target) return [l, r];
    if (s < target) l++; else r--;
  }
  return null;
}
console.log(twoSumSorted([1, 2, 4, 7, 11, 15], 15));   // [ 2, 4 ]  (4 + 11)
```

It needs the data to be **sorted** (or sortable, at O(n log n) cost) for the "move the smaller side" logic to be valid. If the array is unsorted, a **hash map** gives O(n) too.

## How do you recognise a dynamic programming problem? Memoisation vs tabulation?

Think **dynamic programming (DP)** when the problem asks for a **count, minimum, maximum or yes/no** and has:
1. **Overlapping subproblems:** the same smaller question is solved again and again.
2. **Optimal substructure:** the best answer is built from best answers to smaller pieces.

Steps: define the **state** (what does `dp[i]` mean?), the **transition** (how does it depend on smaller states?), the **base cases**, and the **order**.

- **Memoisation (top-down):** write the recursion, then cache results. Easy to write, but uses the call stack.
- **Tabulation (bottom-up):** fill a table from small to large with loops. Faster in practice and often reduces memory (keep only the last few values).

```js
// Fibonacci: memo vs tabulation
const memo = new Map();
const fibM = (n) => n < 2 ? n : memo.get(n) ?? (memo.set(n, fibM(n - 1) + fibM(n - 2)), memo.get(n));
function fibT(n) { if (n < 2) return n; let a = 0, b = 1; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return b; }
console.log(fibM(50), fibT(50));   // 12586269025 12586269025

// Coin change: fewest coins for an amount
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity); dp[0] = 0;
  for (let x = 1; x <= amount; x++)
    for (const c of coins) if (c <= x) dp[x] = Math.min(dp[x], dp[x - c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}
console.log(coinChange([1, 2, 5], 11), coinChange([2], 3));   // 3 -1
```

## What is "binary search on the answer"?

Normal binary search finds a value in a sorted array. **Binary search on the answer** searches a **range of possible answers** (a speed, a capacity, a day number) when you can test a guess with a function `feasible(x)` that is **monotonic**: false, false, ..., true, true, ...

Steps: set `lo` and `hi` as the smallest and largest possible answers, test `mid`, and move toward the smallest value that works. Time is **O(log(range) x cost of the check)**.

```js
// Koko eats bananas: smallest speed (per hour) that finishes all piles in h hours
function minSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const hours = piles.reduce((s, p) => s + Math.ceil(p / mid), 0);
    if (hours <= h) hi = mid;      // fast enough: try slower
    else lo = mid + 1;             // too slow: need faster
  }
  return lo;
}
console.log(minSpeed([3, 6, 7, 11], 8));   // 4
```

Clue words: "minimum possible maximum", "smallest capacity/speed that still works", "largest minimum distance". Watch the off-by-one in the loop condition and use `hi = mid` (not `mid - 1`) when `mid` itself might be the answer.
