# Codebase Patterns

## 64-bit Arithmetic
- Always use `BigInt` for calculator operations to prevent precision loss.
- Bitwise operators like `&`, `|`, `^`, `~`, `<<`, `>>` work naturally with `BigInt`.

## Centralized State
- The `useProgrammerCalculator` hook handles all state (current value, active base, bit-width).
- Components should only use formatted values and call action functions provided by the hook.

## Type Safety
- Due to `verbatimModuleSyntax` in `tsconfig.json`, types MUST be imported using the `type` keyword.
  ```typescript
  import { type Base } from './hooks/useProgrammerCalculator';
  ```

## Testing
- Components and hooks are tested with `vitest` and `jsdom`.
- Acceptance criteria are mapped to specific test cases.
