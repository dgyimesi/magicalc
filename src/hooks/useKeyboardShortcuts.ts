import { useEffect } from 'react';
import type { Base, BitWidth } from './useProgrammerCalculator';

interface ShortcutActions {
  setBase: (base: Base) => void;
  setBitWidth: (width: BitWidth) => void;
  appendDigit: (digit: string) => void;
  clear: () => void;
  deleteLastDigit: () => void;
  isDigitDisabled: (digit: string) => boolean;
}

export const useKeyboardShortcuts = ({
  setBase,
  setBitWidth,
  appendDigit,
  clear,
  deleteLastDigit,
  isDigitDisabled,
}: ShortcutActions) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent shortcuts if user is typing in an input (not currently applicable, but good practice)
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      const { key, ctrlKey, altKey } = event;

      // Base Switching (F2-F5)
      if (key === 'F2') {
        event.preventDefault();
        setBase('HEX');
      } else if (key === 'F3') {
        event.preventDefault();
        setBase('DEC');
      } else if (key === 'F4') {
        event.preventDefault();
        setBase('OCT');
      } else if (key === 'F5') {
        event.preventDefault();
        setBase('BIN');
      }

      // Bit-Width Switching (Q, D, W, B)
      // We check if it's just the key without modifiers to avoid conflict with hex input
      // Actually, Windows Calculator uses these even when Hex is active.
      // But we should be careful. 
      // Q: Qword, D: Dword, W: Word, B: Byte
      if (!ctrlKey && !altKey) {
        const upperKey = key.toUpperCase();
        if (upperKey === 'Q') {
          setBitWidth('QWORD');
        } else if (upperKey === 'D' && isDigitDisabled('D')) {
          setBitWidth('DWORD');
        } else if (upperKey === 'W') {
          setBitWidth('WORD');
        } else if (upperKey === 'B' && isDigitDisabled('B')) {
          setBitWidth('BYTE');
        }
      }

      // Digits 0-9 and A-F
      const digit = key.toUpperCase();
      if (/^[0-9A-F]$/.test(digit)) {
        if (!isDigitDisabled(digit)) {
          // If Hex is active, D and B are digits. 
          // Windows Calculator uses Q, D, W, B for bit-width.
          // Let's see how it handles D and B in Hex mode.
          // In Windows Calculator, in Hex mode:
          // 'd' is digit D. 
          // So the shortcuts for bit-width might be different or ignored if they conflict.
          // Looking at Windows Calculator: 
          // F2: Hex, F3: Dec, F4: Oct, F5: Bin
          // Q: Qword, D: Dword, W: Word, B: Byte
          // If I press 'D' in Hex mode, it inputs 'D'. It DOES NOT switch to Dword.
          // So my `isDigitDisabled` check above is correct for D and B.
          appendDigit(digit);
        }
      }

      // Clear (Esc -> C, Del -> CE)
      if (key === 'Escape') {
        clear();
      } else if (key === 'Delete') {
        // CE in our current implementation is same as Clear
        clear();
      }

      // Backspace
      if (key === 'Backspace') {
        deleteLastDigit();
      }

      // Arithmetic (simplified for now as they are not implemented in the hook yet)
      // But we can map them to something if we had the logic.
      // For now, let's just handle the keys we were asked for.
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setBase, setBitWidth, appendDigit, clear, deleteLastDigit, isDigitDisabled]);
};
