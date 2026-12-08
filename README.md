# Quantity Selector UI Upgrade

A responsive HTML/CSS/JavaScript reconstruction of the supplied 11.7-second video.

## Video contents recreated

### Basic Quantity UI
- Horizontal white quantity control.
- Minus button, centered quantity number, plus button.
- Initial quantity: `1`.

### Premium Quantity UI
- Large rounded capsule with purple-to-blue gradient border.
- Soft neumorphic circular minus and plus buttons.
- Centered two-digit quantity display (`01`).
- Purple minus accent and blue plus accent.
- Soft layered shadows and subtle button press states.

## Interactions
- Both selectors increment and decrement independently.
- Minimum quantity is 1; decrement cannot go below 1.
- Maximum quantity is 99.
- Premium value uses two-digit formatting (`01`, `02`, ... `09`, `10`).
- Buttons are disabled at their respective limits.
- Keyboard accessible native buttons with visible focus outlines.
- Responsive mobile and desktop layout.

## Source code visible in the video
The HTML preview shows `.quantity-card`, `.qty-btn minus`, `id="minus"`, `.quantity-content`, `.count`, `id="count"`, `.qty-btn plus`, and `id="plus"`.
The CSS preview shows a white/white background gradient layered with purple-to-blue border gradient, multi-layer `box-shadow`, and circular quantity buttons.
The JavaScript preview shows `let qty = 1`, a `count` element, `String(qty).padStart(2, "0")`, plus increment and minus decrement guarded by `if (qty > 1)`.

This project follows those visible structures and behavior. The complete source text is too small to transcribe every line reliably, so this is a complete runnable reconstruction, not a byte-for-byte extraction.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
quantity-selector-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```
