import { useState, useCallback } from 'react';

export type Base = 'HEX' | 'DEC' | 'OCT' | 'BIN';
export type BitWidth = 'QWORD' | 'DWORD' | 'WORD' | 'BYTE';
export type Operator = '+' | '-' | '*' | '/' | 'AND' | 'OR' | 'XOR' | 'Lsh' | 'Rsh' | null;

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
  const [previousValue, setPreviousValue] = useState<bigint | null>(null);
  const [operator, setOperator] = useState<Operator>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [activeBase, setActiveBase] = useState<Base>('DEC');
  const [bitWidth, setBitWidthState] = useState<BitWidth>('QWORD');

  const truncate = useCallback((val: bigint, width: BitWidth) => {
    const bits = BIT_WIDTH_MAP[width];
    return BigInt.asUintN(bits, val);
  }, []);

  const updateValue = useCallback((newValue: bigint) => {
    setValue(truncate(newValue, bitWidth));
  }, [bitWidth, truncate]);

  const setBitWidth = useCallback((newWidth: BitWidth) => {
    setBitWidthState(newWidth);
    setValue((prev) => truncate(prev, newWidth));
    if (previousValue !== null) {
      setPreviousValue(truncate(previousValue, newWidth));
    }
  }, [previousValue, truncate]);

  const setBase = useCallback((base: Base) => {
    setActiveBase(base);
  }, []);

  const appendDigit = useCallback((digit: string) => {
    const base = BASE_MAP[activeBase];
    const digitValue = BigInt(parseInt(digit, 16));

    if (waitingForOperand) {
      setValue(digitValue);
      setWaitingForOperand(false);
      return;
    }

    setValue((prev) => {
      try {
        const newValue = prev * BigInt(base) + digitValue;
        return truncate(newValue, bitWidth);
      } catch {
        return prev;
      }
    });
  }, [activeBase, bitWidth, truncate, waitingForOperand]);

  const deleteLastDigit = useCallback(() => {
    setValue((prev) => prev / BigInt(BASE_MAP[activeBase]));
  }, [activeBase]);

  const performCalculation = useCallback((op: Operator, v1: bigint, v2: bigint): bigint => {
    switch (op) {
      case '+': return v1 + v2;
      case '-': return v1 - v2;
      case '*': return v1 * v2;
      case '/': return v2 === 0n ? 0n : v1 / v2;
      case 'AND': return v1 & v2;
      case 'OR': return v1 | v2;
      case 'XOR': return v1 ^ v2;
      case 'Lsh': return v1 << v2;
      case 'Rsh': return v1 >> v2;
      default: return v2;
    }
  }, []);

  const setOperation = useCallback((nextOperator: Operator) => {
    if (operator && !waitingForOperand) {
      const result = truncate(performCalculation(operator, previousValue ?? 0n, value), bitWidth);
      setPreviousValue(result);
      setValue(result);
    } else {
      setPreviousValue(value);
    }
    
    setOperator(nextOperator);
    setWaitingForOperand(true);
  }, [value, previousValue, operator, waitingForOperand, bitWidth, truncate, performCalculation]);

  const calculateResult = useCallback(() => {
    if (operator === null || previousValue === null) return;

    const result = truncate(performCalculation(operator, previousValue, value), bitWidth);
    setValue(result);
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  }, [value, previousValue, operator, bitWidth, truncate, performCalculation]);

  const negate = useCallback(() => {
    setValue((prev) => truncate(-prev, bitWidth));
  }, [bitWidth, truncate]);

  const bitwiseNot = useCallback(() => {
    setValue((prev) => truncate(~prev, bitWidth));
  }, [bitWidth, truncate]);

  const clear = useCallback(() => {
    setValue(0n);
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  }, []);

  const formatValue = (val: bigint, base: Base): string => {
    const bits = BIT_WIDTH_MAP[bitWidth];
    if (base === 'DEC') {
      return BigInt.asIntN(bits, val).toString(10).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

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
    operator,
    updateValue,
    setBase,
    setBitWidth,
    appendDigit,
    deleteLastDigit,
    setOperation,
    calculateResult,
    negate,
    bitwiseNot,
    clear,
    formatValue,
  };
};
