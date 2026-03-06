# Keypad Button Disabling Pattern

This project uses a base-aware keypad that disables invalid digits based on the current active base (`HEX`, `DEC`, `OCT`, `BIN`).

## Disabling Logic
The `isDigitDisabled` function in `App.tsx` handles the logic for each base:
- **BIN**: Only `0` and `1` are enabled.
- **OCT**: Digits `0-7` are enabled.
- **DEC**: Digits `0-9` are enabled.
- **HEX**: All digits `0-F` are enabled.

## Visual Feedback
Disabled buttons are styled in `App.css` to provide visual feedback:
- Reduced opacity (0.5).
- Greyscale filter.
- Changed cursor to default.
- Specific color for disabled state.

## Testing
Tests for keypad disabling logic should be placed in `src/App.keypad.test.tsx` and scoped to the `.keypad` container to avoid collisions with the multi-base display values.
