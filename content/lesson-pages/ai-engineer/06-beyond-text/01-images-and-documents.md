---
id: ai-engineer-images-and-documents
topic: ai-engineer
part: beyond-text
title: "Send images to the model"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Modern models can read images (photos, screenshots, charts, scanned pages). You add an `image` block next to your text in the message.

**Example:** "Extract the total from this receipt."

## Key idea
An image is just another content block: base64 data, a URL, or an uploaded file id. Put the image before the question.

## Worked example
| Source type | When to use |
|---|---|
| base64 | small images you already hold in memory |
| url | images on a public web address |
| file id (Files API) | upload once, reuse many times |

## Code
```python
import base64

with open("receipt.png", "rb") as f:
    data = base64.standard_b64encode(f.read()).decode()

r = client.messages.create(model="claude-sonnet-5-6", max_tokens=500, messages=[{
    "role": "user",
    "content": [
        {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": data}},
        {"type": "text", "text": "What is the total on this receipt?"},
    ],
}])
```

## Trade-offs
Images cost tokens (large images use more) and models can misread small or blurry text, so resize sensibly and verify important numbers.

## Mistakes
- Sending huge images when a smaller one is enough.
- Trusting numbers read from a blurry photo.
- Expecting the model to generate or edit images (it reads them).

## Self-check
Q: Can Claude create or edit images?
A: No. It understands and describes images, but it does not generate or edit them.
