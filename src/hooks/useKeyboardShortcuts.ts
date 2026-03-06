import { useEffect } from 'react';
import type { Base, BitWidth, Operator } from './useProgrammerCalculator';

interface KeyboardShortcutsProps {
  setBase: (base: Base) => void;
  setBitWidth: (width: BitWidth) => void;
  appendDigit: (digit: string) => void;
  clear: () => void;
  deleteLastDigit: () => void;
  isDigitDisabled: (digit: string) => boolean;
  calculateResult: () => void;
  setOperation: (op: Operator) => void;
}

export const useKeyboardShortcuts = ({
  setBase,
  setBitWidth,
  appendDigit,
  clear,
  deleteLastDigit,
  isDigitDisabled,
  calculateResult,
  setOperation,
}: KeyboardShortcutsProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      const lowerKey = event.key.toLowerCase();

      // Bases
      if (event.key === 'F2') { event.preventDefault(); setBase('HEX'); }
      if (event.key === 'F3') { event.preventDefault(); setBase('DEC'); }
      if (event.key === 'F4') { event.preventDefault(); setBase('OCT'); }
      if (event.key === 'F5') { event.preventDefault(); setBase('BIN'); }

      // Bit-Width - only if NOT a valid digit in current base
      if (lowerKey === 'q' && isDigitDisabled('Q')) { setBitWidth('QWORD'); return; }
      if (lowerKey === 'd' && isDigitDisabled('D')) { setBitWidth('DWORD'); return; }
      if (lowerKey === 'w' && isDigitDisabled('W')) { setBitWidth('WORD'); return; }
      if (lowerKey === 'b' && isDigitDisabled('B')) { setBitWidth('BYTE'); return; }

      // Digits 0-9 and A-F
      if (/^[0-9A-F]$/.test(key) && !isDigitDisabled(key)) {
        appendDigit(key);
        return;
      }

      // Actions
      if (event.key === 'Escape') clear();
      if (event.key === 'Backspace') deleteLastDigit();
      if (event.key === 'Enter' || event.key === '=') calculateResult();

      // Operators
      if (event.key === '+') setOperation('+');
      if (event.key === '-') setOperation('-');
      if (event.key === '*') setOperation('*');
      if (event.key === '/') setOperation('/');
      if (key === '&') setOperation('AND');
      if (key === '|') setOperation('OR');
      if (key === '^') setOperation('XOR');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setBase, setBitWidth, appendDigit, clear, deleteLastDigit, isDigitDisabled, calculateResult, setOperation]);
};
