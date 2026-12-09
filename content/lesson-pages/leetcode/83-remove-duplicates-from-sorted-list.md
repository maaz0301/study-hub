---
id: leetcode-83-remove-duplicates-from-sorted-list
topic: leetcode
part: easy-problems
title: "83. Remove Duplicates from Sorted List"
level: beginner
pattern: single-pass
tags: [linked-list, sorted]
languages: [csharp, javascript]
prerequisites: [leetcode/visual-guide-four-pointer-patterns]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
The list is sorted. Delete repeated values so each value appears once.

**Example:** `1→1→2→3→3` becomes `1→2→3`.

## Key idea
Because the list is sorted, equal values sit next to each other, so you only compare each node with the one after it.

## Diagram
```text
1 → 1 → 2 → 3 → 3
cur on first 1: next is also 1, skip it   →  1 → 2 → 3 → 3
cur on 3: next is also 3, skip it         →  1 → 2 → 3
```

## Dry run
List `1→1→2→3→3`.

| Step | cur | cur.next | Action | List now |
|---|---|---|---|---|
| 1 | 1 | 1 | equal: skip next, stay | `1→2→3→3` |
| 2 | 1 | 2 | different: move on | `1→2→3→3` |
| 3 | 2 | 3 | different: move on | `1→2→3→3` |
| 4 | 3 | 3 | equal: skip next, stay | `1→2→3` |
| 5 | 3 | null | no next: stop | `1→2→3` |

## Code
```csharp
public ListNode? DeleteDuplicates(ListNode? head)
{
    var cur = head;
    while (cur?.next != null)
    {
        if (cur.val == cur.next.val) cur.next = cur.next.next;   // unlink the duplicate, stay
        else cur = cur.next;                                      // different value, move on
    }
    return head;   // the head never changes
}
```

```javascript
var deleteDuplicates = function (head) {
  let cur = head;
  while (cur && cur.next) {
    if (cur.val === cur.next.val) cur.next = cur.next.next;  // unlink the duplicate
    else cur = cur.next;                                     // move on
  }
  return head;
};
```

## Complexity
O(n) time, O(1) space.

## Mistakes
- Moving `cur` forward after deleting, which misses a third copy such as `1→1→1`.
- Using a set of seen values; that works for unsorted lists but wastes memory here.
- Forgetting the empty list, where `head` is `null`.

## Self-check
Q: Why does `cur` stay where it is after a deletion?
A: The new `cur.next` may be another copy of the same value, so it has to be checked too.
