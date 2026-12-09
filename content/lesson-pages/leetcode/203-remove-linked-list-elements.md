---
id: leetcode-203-remove-linked-list-elements
topic: leetcode
part: easy-problems
title: "203. Remove Linked List Elements"
level: beginner
pattern: dummy-head
tags: [linked-list, pointers]
languages: [csharp, javascript]
prerequisites: [leetcode-21-merge-two-sorted-lists]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Delete every node whose value equals `val`, and return the new head.

**Example:** `1→2→6→3→4→5→6` with `val = 6` becomes `1→2→3→4→5`.

## Key idea
Put a dummy node before the head. Then deleting the first node works exactly like deleting any other node.

## Diagram
```text
dummy → 1 → 2 → 6 → 3 → 4 → 5 → 6          val = 6
skip each 6:  dummy → 1 → 2 ────→ 3 → 4 → 5 ────→ null
```

## Dry run
List `6→1→6`, `val = 6`. `cur` starts on the dummy.

| Step | cur | cur.next | Action | List after dummy |
|---|---|---|---|---|
| 1 | dummy | 6 | matches: unlink | `1→6` |
| 2 | dummy | 1 | keep: move on | `1→6` |
| 3 | 1 | 6 | matches: unlink | `1` |
| 4 | 1 | null | stop, return dummy.next | `1` |

## Code
```csharp
public ListNode? RemoveElements(ListNode? head, int val)
{
    var dummy = new ListNode(0, head);   // sits before the real head
    var cur = dummy;
    while (cur.next != null)
    {
        if (cur.next.val == val) cur.next = cur.next.next;   // delete, stay
        else cur = cur.next;                                  // keep, move on
    }
    return dummy.next;   // the head may have been deleted
}
```

```javascript
var removeElements = function (head, val) {
  const dummy = new ListNode(0, head);  // sits before the real head
  let cur = dummy;
  while (cur.next) {
    if (cur.next.val === val) cur.next = cur.next.next;  // delete, stay
    else cur = cur.next;                                 // keep, move on
  }
  return dummy.next;
};
```

## Complexity
O(n) time, O(1) space.

## Mistakes
- Returning `head` instead of `dummy.next`; if the head was deleted, the old head is wrong.
- Looking at `cur.val` instead of `cur.next.val`, which leaves no way to unlink the current node.
- Moving `cur` after a deletion, which skips a second matching node in a row.

## Self-check
Q: What is returned when every node matches `val`?
A: `null`. Every node is unlinked, so `dummy.next` ends up empty.
