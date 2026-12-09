---
id: leetcode-234-palindrome-linked-list
topic: leetcode
part: easy-problems
title: "234. Palindrome Linked List"
level: beginner
pattern: middle-and-reverse
tags: [linked-list, pointers]
languages: [csharp, javascript]
prerequisites: [leetcode-876-middle-of-the-linked-list, leetcode-206-reverse-linked-list]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Does the list read the same forwards and backwards?

**Example:** `1→2→2→1` returns `true`; `1→2` returns `false`.

## Key idea
Find the middle, reverse the second half, then walk both halves together and compare values.

## Diagram
```text
1 → 2 → 2 → 1
middle: slow stops on the second 2
reverse the second half:   [2 → 1]  becomes  [1 → 2]
compare first half 1 → 2 with reversed half 1 → 2: equal, so a palindrome
```

## Dry run
List `1→2→3→2→1` (odd length).

| Step | What happens | Result |
|---|---|---|
| 1 | fast/slow find the middle | slow on `3` |
| 2 | reverse from the middle | second half `1→2→3` |
| 3 | compare 1 with 1, then 2 with 2 | equal |
| 4 | compare 3 with 3 (the middle meets itself) | equal |
| 5 | reversed half is used up | return `true` |

## Code
```csharp
public bool IsPalindrome(ListNode? head)
{
    ListNode? slow = head, fast = head;
    while (fast?.next != null) { slow = slow!.next; fast = fast.next.next; }   // 1. find the middle

    ListNode? prev = null;                                                       // 2. reverse the second half
    while (slow != null) { var nx = slow.next; slow.next = prev; prev = slow; slow = nx; }

    ListNode? l = head, r = prev;                                                // 3. compare the halves
    while (r != null)
    {
        if (l!.val != r.val) return false;
        l = l.next; r = r.next;
    }
    return true;
}
```

```javascript
var isPalindrome = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }      // 1. find the middle
  let prev = null;                                                            // 2. reverse the second half
  while (slow) { const n = slow.next; slow.next = prev; prev = slow; slow = n; }
  for (let a = head, b = prev; b; a = a.next, b = b.next) {                   // 3. compare the halves
    if (a.val !== b.val) return false;
  }
  return true;
};
```

## Complexity
O(n) time, O(1) space. Copying the values into an array and using two pointers is simpler but needs O(n) space. This version changes the list; reverse the half again if the caller needs it intact.

## Mistakes
- Comparing until the first half ends instead of until the reversed half ends, which reads past the middle on odd lengths.
- Forgetting that the list is modified; some interviewers ask you to restore it.
- Reversing the whole list instead of only the second half.

## Self-check
Q: What is the simpler solution if O(n) memory is allowed?
A: Copy the values into an array, then compare from both ends with two pointers.
