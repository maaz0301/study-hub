---
id: leetcode-876-middle-of-the-linked-list
topic: leetcode
part: easy-problems
title: "876. Middle of the Linked List"
level: beginner
pattern: fast-slow
tags: [linked-list, pointers]
languages: [csharp, javascript]
prerequisites: [leetcode-141-linked-list-cycle]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Return the middle node. If there are two middles (even length), return the second one.

**Example:** `1→2→3→4→5` returns node `3`; `1→2→3→4→5→6` returns node `4`.

## Key idea
The fast pointer moves twice as fast, so when it reaches the end the slow pointer is halfway.

## Diagram
```text
1 → 2 → 3 → 4 → 5 → null
slow visits: 1, 2, 3        fast visits: 1, 3, 5 (end)
```

## Dry run
List `1→2→3→4` (even length).

| Step | slow | fast | Keep going? |
|---|---|---|---|
| start | 1 | 1 | fast.next exists, yes |
| 1 | 2 | 3 | fast.next exists, yes |
| 2 | 3 | null | fast is null, stop: return 3 |

## Code
```csharp
public ListNode? MiddleNode(ListNode? head)
{
    ListNode? slow = head, fast = head;
    while (fast?.next != null)   // fast can still take two steps
    {
        slow = slow!.next;       // 1 step
        fast = fast.next.next;   // 2 steps
    }
    return slow;                 // halfway: the second middle for even lengths
}
```

```javascript
var middleNode = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {   // fast can still take two steps
    slow = slow.next;           // 1 step
    fast = fast.next.next;      // 2 steps
  }
  return slow;                  // second middle when the length is even
};
```

## Complexity
O(n) time, O(1) space. Counting the nodes and walking to n / 2 also works but needs two passes.

## Mistakes
- Using `while (fast.next?.next != null)`, which stops one step early and returns the first middle.
- Starting `fast` at `head.next`, which also shifts the answer to the first middle.
- Not trying a one-node and a two-node list when testing.

## Self-check
Q: For `1→2→3→4→5→6`, which node is returned and why?
A: Node `4`. The loop keeps going while `fast` and `fast.next` exist, so `slow` stops on the second middle.
