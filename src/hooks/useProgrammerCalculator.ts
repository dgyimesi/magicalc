import { useState, useCallback } from 'react';

export type Base = 'HEX' | 'DEC' | 'OCT' | 'BIN';

const BASE_MAP: Record<Base, number> = {
  HEX: 16,
  DEC: 10,
  OCT: 8,
  BIN: 2,
};

export const useProgrammerCalculator = () => {
  const [value, setValue] = useState<bigint>(0n);
  const [activeBase, setActiveBase] = useState<Base>('DEC');

  const updateValue = useCallback((newValue: bigint) => {
    // For simplicity, we'll keep it within 64-bit unsigned for now.
    // We'll handle overflow properly in CALC-002.
    setValue(newValue);
  }, []);

  const setBase = useCallback((base: Base) => {
    setActiveBase(base);
  }, []);

  const appendDigit = useCallback((digit: string) => {
    setValue((prev) => {
      try {
        const base = BASE_MAP[activeBase];
        const digitValue = BigInt(parseInt(digit, base));
        return prev * BigInt(base) + digitValue;
      } catch (e) {
        return prev;
      }
    });
  }, [activeBase]);

  const deleteLastDigit = useCallback(() => {
    setValue((prev) => prev / BigInt(BASE_MAP[activeBase]));
  }, [activeBase]);

  const clear = useCallback(() => {
    setValue(0n);
  }, []);

  const formatValue = (val: bigint, base: Base): string => {
    switch (base) {
      case 'HEX':
        return val.toString(16).toUpperCase().replace(/(.{4})/g, '$1 ').trim();
      case 'DEC':
        return val.toString(10).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      case 'OCT':
        return val.toString(8);
      case 'BIN':
        // For binary, Windows calculator groups bits by 4
        const bin = val.toString(2);
        // Pad to multiple of 4? No, let's just group from right.
        return bin.split('').reverse().join('')
          .match(/.{1,4}/g)!.join(' ')
          .split('').reverse().join('');
      default:
        return val.toString(10);
    }
  };

  return {
    value,
    activeBase,
    updateValue,
    setBase,
    appendDigit,
    deleteLastDigit,
    clear,
    formatValue,
  };
};
