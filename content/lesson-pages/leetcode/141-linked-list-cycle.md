---
id: leetcode-141-linked-list-cycle
topic: leetcode
part: easy-problems
title: "141. Linked List Cycle"
level: beginner
pattern: fast-slow
tags: [linked-list, pointers, cycle]
languages: [csharp, javascript]
prerequisites: [leetcode/visual-guide-four-pointer-patterns]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Does following the `next` pointers ever loop back to an earlier node? Return true or false.

**Example:** `3→2→0→-4` where the tail points back to `2` returns `true`.

## Key idea
Send a slow pointer (1 step) and a fast pointer (2 steps). In a loop the fast one gains one node per step, so it must land on the slow one.

## Diagram
```text
1 → 2 → 3 → 4
        ↑       ↓
        └─ 6 ← 5        (6 points back to 3: a cycle)
```

## Dry run
List `1→2→3→4→5→6`, where 6 points back to 3.

| Step | slow | fast | Same node? |
|---|---|---|---|
| start | 1 | 1 | (start, not checked) |
| 1 | 2 | 3 | no |
| 2 | 3 | 5 | no |
| 3 | 4 | 3 | no |
| 4 | 5 | 5 | yes, return true |

## Code
```csharp
public bool HasCycle(ListNode? head)
{
    ListNode? slow = head, fast = head;
    while (fast?.next != null)      // fast can take two steps
    {
        slow = slow!.next;          // 1 step
        fast = fast.next.next;      // 2 steps
        if (slow == fast) return true;   // they met: there is a loop
    }
    return false;                   // fast reached the end: no loop
}
```

```javascript
var hasCycle = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {       // fast can take two steps
    slow = slow.next;               // 1 step
    fast = fast.next.next;          // 2 steps
    if (slow === fast) return true; // they met: there is a loop
  }
  return false;                     // fast reached the end
};
```

## Complexity
O(n) time, O(1) space. A `HashSet` of visited nodes is simpler to explain but uses O(n) space.

## Mistakes
- Checking `slow == fast` before moving them, which is true at the start for every list.
- Testing only `fast != null` and then reading `fast.next.next`, which crashes on even-length lists.
- Comparing node values instead of node references; two different nodes can hold the same value.

## Self-check
Q: Why can the fast pointer never jump over the slow one inside the loop?
A: The gap between them shrinks by exactly one node per step, so it reaches zero instead of skipping past it.
