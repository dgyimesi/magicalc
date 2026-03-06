import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useProgrammerCalculator } from './useProgrammerCalculator';

describe('useProgrammerCalculator Operators', () => {
  it('should perform addition correctly', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    
    act(() => { result.current.appendDigit('5'); });
    act(() => { result.current.setOperation('+'); });
    act(() => { result.current.appendDigit('7'); });
    act(() => { result.current.calculateResult(); });
    
    expect(result.current.value).toBe(12n);
  });

  it('should perform bitwise AND correctly', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    
    act(() => { result.current.setBase('HEX'); });
    act(() => { result.current.appendDigit('F'); });
    act(() => { result.current.setOperation('AND'); });
    act(() => { result.current.appendDigit('3'); });
    act(() => { result.current.calculateResult(); });
    
    expect(result.current.value).toBe(3n);
  });

  it('should handle overflow according to bit-width (BYTE)', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    
    act(() => { result.current.setBitWidth('BYTE'); });
    act(() => { result.current.setBase('DEC'); });
    act(() => { result.current.appendDigit('2'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.setOperation('+'); });
    act(() => { result.current.appendDigit('1'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.calculateResult(); });
    
    expect(result.current.value).toBe(44n);
  });

  it('should handle division by zero', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    
    act(() => { result.current.appendDigit('1'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.setOperation('/'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.calculateResult(); });
    
    expect(result.current.value).toBe(0n);
  });

  it('should handle bitwise NOT', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    
    act(() => { result.current.setBitWidth('BYTE'); });
    act(() => { result.current.setBase('HEX'); });
    act(() => { result.current.appendDigit('0'); });
    act(() => { result.current.bitwiseNot(); });
    
    expect(result.current.value).toBe(255n);
  });

  it('should handle negation (±)', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    
    act(() => { result.current.setBitWidth('BYTE'); });
    act(() => { result.current.appendDigit('1'); });
    act(() => { result.current.negate(); });
    
    expect(result.current.value).toBe(255n);
  });
});
