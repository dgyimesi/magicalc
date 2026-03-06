import { useState, useCallback } from 'react';

export type Base = 'HEX' | 'DEC' | 'OCT' | 'BIN';
export type BitWidth = 'QWORD' | 'DWORD' | 'WORD' | 'BYTE';

const BASE_MAP: Record<Base, number> = {
  HEX: 16,
  DEC: 10,
  OCT: 8,
  BIN: 2,
};

const BIT_WIDTH_MAP: Record<BitWidth, number> = {
  QWORD: 64,
  DWORD: 32,
  WORD: 16,
  BYTE: 8,
};

export const useProgrammerCalculator = () => {
  const [value, setValue] = useState<bigint>(0n);
  const [activeBase, setActiveBase] = useState<Base>('DEC');
  const [bitWidth, setBitWidthState] = useState<BitWidth>('QWORD');

  const truncate = useCallback((val: bigint, width: BitWidth) => {
    const bits = BIT_WIDTH_MAP[width];
    // We treat values as unsigned internally, but truncation follows bit pattern.
    // BigInt.asUintN(bits, val) gives the unsigned representation of the truncated value.
    return BigInt.asUintN(bits, val);
  }, []);

  const updateValue = useCallback((newValue: bigint) => {
    setValue(truncate(newValue, bitWidth));
  }, [bitWidth, truncate]);

  const setBitWidth = useCallback((newWidth: BitWidth) => {
    setBitWidthState(newWidth);
    setValue((prev) => truncate(prev, newWidth));
  }, [truncate]);

  const setBase = useCallback((base: Base) => {
    setActiveBase(base);
  }, []);

  const appendDigit = useCallback((digit: string) => {
    setValue((prev) => {
      try {
        const base = BASE_MAP[activeBase];
        const digitValue = BigInt(parseInt(digit, base));
        const newValue = prev * BigInt(base) + digitValue;
        return truncate(newValue, bitWidth);
      } catch {
        return prev;
      }
    });
  }, [activeBase, bitWidth, truncate]);

  const deleteLastDigit = useCallback(() => {
    setValue((prev) => prev / BigInt(BASE_MAP[activeBase]));
  }, [activeBase]);

  const clear = useCallback(() => {
    setValue(0n);
  }, []);

  const formatValue = (val: bigint, base: Base): string => {
    const bits = BIT_WIDTH_MAP[bitWidth];
    if (base === 'DEC') {
      // For DEC, we show signed representation (2's complement)
      return BigInt.asIntN(bits, val).toString(10).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    // For other bases, we show unsigned representation
    const unsignedVal = BigInt.asUintN(bits, val);
    
    switch (base) {
      case 'HEX':
        return unsignedVal.toString(16).toUpperCase().replace(/(.{4})/g, '$1 ').trim();
      case 'OCT':
        return unsignedVal.toString(8);
      case 'BIN': {
        const binStr = unsignedVal.toString(2).padStart(bits, '0');
        const groups = binStr.match(/.{1,4}/g);
        return groups ? groups.join(' ') : binStr;
      }
      default:
        return unsignedVal.toString(10);
    }
  };

  return {
    value,
    activeBase,
    bitWidth,
    updateValue,
    setBase,
    setBitWidth,
    appendDigit,
    deleteLastDigit,
    clear,
    formatValue,
  };
};
