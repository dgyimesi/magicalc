import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useProgrammerCalculator } from './useProgrammerCalculator';

describe('useProgrammerCalculator', () => {
  it('initializes with 0 and DEC base', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    expect(result.current.value).toBe(0n);
    expect(result.current.activeBase).toBe('DEC');
  });

  it('updates value correctly in DEC', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.appendDigit('1');
    });
    act(() => {
      result.current.appendDigit('2');
    });
    expect(result.current.value).toBe(12n);
  });

  it('updates value correctly in HEX', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.setBase('HEX');
    });
    act(() => {
      result.current.appendDigit('A');
    });
    expect(result.current.value).toBe(10n);
    act(() => {
      result.current.appendDigit('B');
    });
    expect(result.current.value).toBe(171n); // 0xAB = 171
  });

  it('formats correctly for different bases', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.updateValue(255n);
    });
    expect(result.current.formatValue(255n, 'HEX')).toBe('FF');
    expect(result.current.formatValue(255n, 'DEC')).toBe('255');
    expect(result.current.formatValue(255n, 'OCT')).toBe('377');
    expect(result.current.formatValue(255n, 'BIN')).toBe('0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 1111 1111');
  });

  it('deletes last digit correctly', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.updateValue(123n);
    });
    act(() => {
      result.current.deleteLastDigit();
    });
    expect(result.current.value).toBe(12n);
  });
});
