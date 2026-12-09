---
id: leetcode-160-intersection-of-two-linked-lists
topic: leetcode
part: easy-problems
title: "160. Intersection of Two Linked Lists"
level: beginner
pattern: two-pointers
tags: [linked-list, pointers]
languages: [csharp, javascript]
prerequisites: [leetcode/visual-guide-four-pointer-patterns]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Two lists may join and share their tail. Return the first shared node (the same node in memory, not just the same value), or `null`.

**Example:** A = `4→1→8→4→5` and B = `5→6→1→8→4→5` share the tail from `8`, so the answer is node `8`.

## Key idea
Walk A then B with one pointer, and B then A with the other. Both travel the same total distance, so they reach the shared node on the same step.

## Diagram
```text
A:  4 → 1 ↘
            8 → 4 → 5
B:  5 → 6 → 1 ↗
p walks A then B, q walks B then A: equal total distance
```

## Dry run
A = `a1→c1`, B = `b1→b2→c1` (they share `c1`).

| Step | p | q | Same? |
|---|---|---|---|
| start | a1 | b1 | no |
| 1 | c1 | b2 | no |
| 2 | null (end of A) | c1 | no |
| 3 | b1 (switched to B) | null (end of B) | no |
| 4 | b2 | a1 (switched to A) | no |
| 5 | c1 | c1 | yes, return c1 |

## Code
```csharp
public ListNode? GetIntersectionNode(ListNode? a, ListNode? b)
{
    ListNode? p = a, q = b;
    while (p != q)                      // compare references, not values
    {
        p = p == null ? b : p.next;     // end of A: continue on B
        q = q == null ? a : q.next;     // end of B: continue on A
    }
    return p;                           // the shared node, or null if none
}
```

```javascript
var getIntersectionNode = function (headA, headB) {
  let a = headA, b = headB;
  while (a !== b) {                  // compare references, not values
    a = a ? a.next : headB;          // end of A: continue on B
    b = b ? b.next : headA;          // end of B: continue on A
  }
  return a;                          // the meeting node, or null
};
```

## Complexity
O(n + m) time, O(1) space. A `HashSet` of A's nodes also works, with O(n) space.

## Mistakes
- Comparing values instead of node references; two lists can hold equal values without sharing nodes.
- Switching to the other list's head only when `p.next` is `null`, which skips the `null` step and loops forever when there is no intersection.
- Changing the lists (for example marking nodes); the problem says to leave them as they are.

## Self-check
Q: When the lists never meet, why does the loop still stop?
A: Both pointers become `null` on the same step after `lenA + lenB` moves, and `null == null` ends the loop.
