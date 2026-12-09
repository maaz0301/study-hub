---
id: leetcode-21-merge-two-sorted-lists
topic: leetcode
part: easy-problems
title: "21. Merge Two Sorted Lists"
level: beginner
pattern: dummy-head
tags: [linked-list, merge]
languages: [csharp, javascript]
prerequisites: [leetcode/visual-guide-four-pointer-patterns]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Zip two sorted lists into one sorted list by relinking the nodes you already have (no new nodes).

**Example:** `1→2→4` and `1→3→4` become `1→1→2→3→4→4`.

## Key idea
Compare the two front nodes and attach the smaller one to a tail pointer. A dummy start node means the first node needs no special case.

## Diagram
```text
a: 1 → 2 → 4
b: 1 → 3 → 4
merged: dummy → 1(a) → 1(b) → 2(a) → 3(b) → 4(a) → 4(b)
```

## Dry run
Merge `a = 1→3` and `b = 2→4`.

| Step | a | b | Take | Merged so far |
|---|---|---|---|---|
| 1 | 1 | 2 | 1 from a | `1` |
| 2 | 3 | 2 | 2 from b | `1→2` |
| 3 | 3 | 4 | 3 from a | `1→2→3` |
| 4 | null | 4 | attach rest of b | `1→2→3→4` |

## Code
```csharp
public ListNode? MergeTwoLists(ListNode? a, ListNode? b)
{
    var dummy = new ListNode();   // fake first node: no special case for the head
    var tail = dummy;             // last node of the merged list
    while (a != null && b != null)
    {
        if (a.val <= b.val) { tail.next = a; a = a.next; }   // take from a
        else                { tail.next = b; b = b.next; }   // take from b
        tail = tail.next;                                    // move the tail
    }
    tail.next = a ?? b;   // one list is empty: attach the rest of the other
    return dummy.next;    // skip the dummy
}
```

```javascript
var mergeTwoLists = function (l1, l2) {
  const dummy = new ListNode(0);  // fake first node
  let tail = dummy;               // last node of the merged list
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }  // take from l1
    else { tail.next = l2; l2 = l2.next; }                   // take from l2
    tail = tail.next;
  }
  tail.next = l1 ?? l2;           // attach whatever is left
  return dummy.next;
};
```

## Complexity
O(n + m) time, O(1) extra space, because the existing nodes are relinked.

## Mistakes
- Returning `dummy` instead of `dummy.next`, which adds a fake 0 at the front.
- Forgetting to move `tail` after attaching a node, so nodes overwrite each other.
- Looping until both lists are empty instead of attaching the leftover list in one step.

## Self-check
Q: Why is the leftover list attached with a single assignment?
A: It is already sorted and every value in it is at least as large as the last merged value, so it can be linked as it is.
