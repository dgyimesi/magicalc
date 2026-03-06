# Keypad Button Disabling Pattern

This project uses a base-aware keypad that disables invalid digits based on the current active base (`HEX`, `DEC`, `OCT`, `BIN`).

## Disabling Logic
The `isDigitDisabled` function in `App.tsx` handles the logic for each base:
- **Non-Hex Characters**: (e.g., Q, W, R) are always disabled as digits.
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

# Keyboard Shortcuts Pattern

Keyboard shortcuts are centralized in the `useKeyboardShortcuts` hook in `src/hooks/useKeyboardShortcuts.ts`.

## Shortcut Categories
- **Base Switching**: F2 (HEX), F3 (DEC), F4 (OCT), F5 (BIN).
- **Bit-Width Switching**: Q (QWORD), D (DWORD), W (WORD), B (BYTE).
- **Digits**: 0-9 and A-F.
- **Actions**: Esc (Clear), Enter/= (Calculate), Backspace (Delete Last Digit).
- **Operators**: +, -, *, /, &, |, ^.

## Conflict Handling
In cases where a shortcut key is also a valid digit in the current base (e.g., 'D' and 'B' in HEX mode), the shortcut **must** prioritize digit input over the command (e.g., bit-width switching). This is handled by checking `isDigitDisabled(digit)` before applying the command.

## Testing
Shortcuts are tested in `src/App.keyboard.test.tsx`. Use `act(() => { fireEvent.keyDown(...) })` to ensure state updates are properly handled in tests.

# PWA Offline Pattern

This project implements PWA (Progressive Web App) capabilities using `vite-plugin-pwa` to ensure offline availability and app-like installation.

## Configuration
The PWA setup is centralized in `vite.config.ts` using the `VitePWA` plugin:
- **Service Worker**: Automatically generated using `workbox`.
- **Manifest**: Defines app identity, theme colors, and icons (using `vite.svg` for various sizes).
- **Registration**: Injected at build time in `index.html`.

## Meta Tags
Additional meta tags for iOS and platform compatibility are located in `index.html` (e.g., `apple-mobile-web-app-capable`).

## Testing PWA
Verification is done via build analysis (`npm run build`) and checking for the presence of `sw.js` and `manifest.webmanifest` in the output directory.

# Arithmetic and Bitwise Operations Pattern

Arithmetic and bitwise operations are implemented in the `useProgrammerCalculator` hook using `BigInt`.

## Core Logic
- **Precision**: `BigInt` is used for all internal calculations to ensure 64-bit precision.
- **Truncation**: Every operation result is truncated using `BigInt.asUintN(bits, result)` based on the selected `BitWidth` (Qword, Dword, Word, Byte).
- **2's Complement**: Display values in DEC mode use `BigInt.asIntN(bits, value)` to show signed representation.
- **Chaining**: Setting a new operator while one is already pending triggers the calculation of the intermediate result.

## Edge Cases
- **Division by Zero**: Explicitly handled to return `0n` instead of throwing an error.
- **Waiting for Operand**: A state flag `waitingForOperand` is used to differentiate between starting a new number and appending digits to an existing one after an operator is pressed.

## Testing
Comprehensive logic tests are in `src/hooks/useProgrammerCalculator.operators.test.ts`.
