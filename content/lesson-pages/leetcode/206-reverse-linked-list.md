---
id: leetcode-206-reverse-linked-list
topic: leetcode
part: easy-problems
title: "206. Reverse Linked List"
level: beginner
pattern: reversal
tags: [linked-list, pointers]
languages: [csharp, javascript]
prerequisites: [leetcode/visual-guide-four-pointer-patterns]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Turn the list around so the last node comes first, and return the new head.

**Example:** `1→2→3→4→5` becomes `5→4→3→2→1`.

## Key idea
Walk the list once. At each node, save `next`, flip the arrow to point back, then move both pointers forward.

## Diagram
```text
Before:  null   1 → 2 → 3 → null
Step 1:  null ← 1   2 → 3
Step 2:  null ← 1 ← 2   3
Step 3:  null ← 1 ← 2 ← 3          new head = 3
```

## Dry run
Reverse `1→2→3`. `prev` is the reversed part, `cur` is the node being flipped.

| Step | prev | cur | Action | Reversed so far |
|---|---|---|---|---|
| start | null | 1 | | |
| 1 | 1 | 2 | save next = 2, set 1.next = null | `1` |
| 2 | 2 | 3 | save next = 3, set 2.next = 1 | `2→1` |
| 3 | 3 | null | save next = null, set 3.next = 2 | `3→2→1`, return 3 |

## Code
```csharp
public ListNode? ReverseList(ListNode? head)
{
    ListNode? prev = null, cur = head;   // prev: reversed part, cur: next node to flip
    while (cur != null)
    {
        var next = cur.next;   // 1. save the rest of the list
        cur.next = prev;       // 2. flip the pointer
        prev = cur;            // 3. move prev forward
        cur = next;            // 4. move cur forward
    }
    return prev;               // prev is the old tail, now the head
}
```

```javascript
var reverseList = function (head) {
  let prev = null, cur = head;  // prev: reversed part, cur: next node to flip
  while (cur) {
    const next = cur.next;      // 1. save the rest
    cur.next = prev;            // 2. flip the pointer
    prev = cur;                 // 3. move prev forward
    cur = next;                 // 4. move cur forward
  }
  return prev;                  // the old tail is the new head
};
```

## Complexity
O(n) time, O(1) space. A recursive version also works but uses O(n) call-stack space. This loop is reused in problems 234, 92, 143 and 25.

## Mistakes
- Flipping `cur.next` before saving it, which cuts off the rest of the list.
- Returning `cur` (which is `null` at the end) instead of `prev`.
- Forgetting the empty list and the one-node list; both should come back unchanged.

## Self-check
Q: What does the function return for a list with one node?
A: The same node. The loop runs once, sets its `next` to `null` and returns it as `prev`.
