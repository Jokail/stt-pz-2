const lib = require('./lib');

describe('Test suite for testing lib.js', () => {
  describe('Test suite for testing sum function', () => {
    it('should return sum of two numbers', () => {
      expect(lib.sum(1, 2)).toEqual(3);
      expect(lib.sum(-10, 5)).toEqual(-5);
      expect(lib.sum(-10, 10)).toEqual(0);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.sum('5', '1')).toEqual(6);
      expect(lib.sum(10, '1')).toEqual(11);
    });

    it('should return NaN for a non numeric argument', () => {
      expect(lib.sum('abc', 1)).toBeNaN();
      expect(lib.sum(1)).toBeNaN();
    });
  });

  describe('Test suite for testing subtraction function', () => {
    it('should return subtraction of two numbers', () => {
      expect(lib.subtraction(5, 1)).toEqual(4);
      expect(lib.subtraction(10, 15)).toEqual(-5);
      expect(lib.subtraction(7, 7)).toEqual(0);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.subtraction('10', '4')).toEqual(6);
      expect(lib.subtraction('10', 4)).toEqual(6);
      expect(lib.subtraction(10, '4')).toEqual(6);
    });

    it('should work with negative numbers and floats', () => {
      expect(lib.subtraction(-5, -3)).toEqual(-2);
      expect(lib.subtraction(5.5, 2.5)).toEqual(3);
    });

    it('should return NaN for a non numeric argument', () => {
      expect(lib.subtraction('abc', 1)).toBeNaN();
      expect(lib.subtraction(1)).toBeNaN();
    });
  });

  describe('Test suite for testing division function', () => {
    it('should return division of two numbers', () => {
      expect(lib.division(10, 2)).toEqual(5);
      expect(lib.division(7, 2)).toEqual(3.5);
      expect(lib.division(-8, 2)).toEqual(-4);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.division('9', '3')).toEqual(3);
    });

    it('should return Infinity when dividing by zero', () => {
      expect(lib.division(1, 0)).toEqual(Infinity);
      expect(lib.division(-1, 0)).toEqual(-Infinity);
    });

    it('should return NaN for zero divided by zero', () => {
      expect(lib.division(0, 0)).toBeNaN();
    });

    it('should return NaN for a non numeric argument', () => {
      expect(lib.division('abc', 2)).toBeNaN();
    });
  });

  describe('Test suite for testing multiplication function', () => {
    it('should return multiplication of two numbers', () => {
      expect(lib.multiplication(3, 4)).toEqual(12);
      expect(lib.multiplication(2.5, 4)).toEqual(10);
    });

    it('should follow the sign rules', () => {
      expect(lib.multiplication(-3, 4)).toEqual(-12);
      expect(lib.multiplication(-3, -4)).toEqual(12);
    });

    it('should return 0 when one of arguments is zero', () => {
      expect(lib.multiplication(0, 100)).toEqual(0);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.multiplication('3', '4')).toEqual(12);
    });

    it('should return NaN for a non numeric argument', () => {
      expect(lib.multiplication('abc', 4)).toBeNaN();
    });
  });

  describe('Test suite for testing percentage function', () => {
    it('should calculate percent from number', () => {
      expect(lib.percentage(200, 10)).toEqual(20);
      expect(lib.percentage(50, 50)).toEqual(25);
      expect(lib.percentage(80, 125)).toEqual(100);
    });

    it('should return 0 when percent is zero', () => {
      expect(lib.percentage(200, 0)).toEqual(0);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.percentage('200', '50')).toEqual(100);
    });

    it('should return NaN for a non numeric argument', () => {
      expect(lib.percentage('abc', 10)).toBeNaN();
    });
  });

  describe('Test suite for testing getWholeNumberPart function', () => {
    it('should return whole part of a positive number', () => {
      expect(lib.getWholeNumberPart(5.9)).toEqual(5);
      expect(lib.getWholeNumberPart(0.99)).toEqual(0);
    });

    it('should cut the fraction without rounding for negative numbers', () => {
      expect(lib.getWholeNumberPart(-5.9)).toEqual(-5);
    });

    it('should return the same value for an integer', () => {
      expect(lib.getWholeNumberPart(7)).toEqual(7);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.getWholeNumberPart('3.14')).toEqual(3);
    });

    it('should return NaN for a non numeric argument', () => {
      expect(lib.getWholeNumberPart('abc')).toBeNaN();
    });
  });

  describe('Test suite for testing getEvenNumbers function', () => {
    it('should return only even numbers', () => {
      expect(lib.getEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
      expect(lib.getEvenNumbers([10, 15, 20])).toEqual([10, 20]);
    });

    it('should treat zero as an even number', () => {
      expect(lib.getEvenNumbers([0, 1])).toEqual([0]);
    });

    it('should return an empty array when there are no even numbers', () => {
      expect(lib.getEvenNumbers([1, 3, 5])).toEqual([]);
    });

    it('should return an empty array for an empty input', () => {
      expect(lib.getEvenNumbers([])).toEqual([]);
    });

    it('should throw a TypeError when the argument is not an array', () => {
      expect(() => lib.getEvenNumbers('1,2,3')).toThrow(TypeError);
      expect(() => lib.getEvenNumbers()).toThrow('getEvenNumbers expects an array of numbers');
    });
  });

  describe('Test suite for testing getMaxNumber function', () => {
    it('should return max number from array', () => {
      expect(lib.getMaxNumber([1, 5, 3])).toEqual(5);
      expect(lib.getMaxNumber([-10, -5, -30])).toEqual(-5);
      expect(lib.getMaxNumber([2.5, 2.7])).toEqual(2.7);
    });

    it('should return the only element of a single item array', () => {
      expect(lib.getMaxNumber([42])).toEqual(42);
    });

    it('should return -Infinity for an empty array', () => {
      expect(lib.getMaxNumber([])).toEqual(-Infinity);
    });

    it('should throw a TypeError when the argument is not an array', () => {
      expect(() => lib.getMaxNumber(5)).toThrow(TypeError);
    });
  });

  describe('Test suite for testing getMinAndMaxNumbers function', () => {
    it('should return object with min and max numbers', () => {
      expect(lib.getMinAndMaxNumbers([3, 1, 7, 5])).toEqual({min: 1, max: 7});
      expect(lib.getMinAndMaxNumbers([-3, -1, -7])).toEqual({min: -7, max: -1});
    });

    it('should return the same min and max for a single item array', () => {
      expect(lib.getMinAndMaxNumbers([42])).toEqual({min: 42, max: 42});
    });

    it('should throw a TypeError when the argument is not an array', () => {
      expect(() => lib.getMinAndMaxNumbers(null)).toThrow(TypeError);
    });
  });

  describe('Test suite for testing arithmeticMeans function', () => {
    it('should calculate arithmetic mean of numbers', () => {
      expect(lib.arithmeticMeans([1, 2, 3])).toEqual(2);
      expect(lib.arithmeticMeans([2, 4])).toEqual(3);
      expect(lib.arithmeticMeans([10])).toEqual(10);
    });

    it('should convert numeric strings to numbers', () => {
      expect(lib.arithmeticMeans(['1', '2', '3'])).toEqual(2);
    });

    it('should return NaN for an empty array', () => {
      expect(lib.arithmeticMeans([])).toBeNaN();
    });

    it('should throw a TypeError when the argument is not an array', () => {
      expect(() => lib.arithmeticMeans('1,2')).toThrow(TypeError);
    });
  });

  describe('Test suite for testing getVowels function', () => {
    it('should return array of vowels from string', () => {
      expect(lib.getVowels('JavaScript')).toEqual(['a', 'a', 'i']);
      expect(lib.getVowels('Hello World')).toEqual(['e', 'o', 'o']);
    });

    it('should keep the original case of the vowels', () => {
      expect(lib.getVowels('AEIOU')).toEqual(['A', 'E', 'I', 'O', 'U']);
    });

    it('should return an empty array when there are no vowels', () => {
      expect(lib.getVowels('rhythm')).toEqual([]);
      expect(lib.getVowels('')).toEqual([]);
    });
  });

  describe('Test suite for testing cancatString function', () => {
    it('should concat array of strings into one string', () => {
      expect(lib.cancatString(['a', 'b', 'c'])).toEqual('abc');
      expect(lib.cancatString(['Jon', ' ', 'Snow'])).toEqual('Jon Snow');
    });

    it('should return an empty string for an empty array', () => {
      expect(lib.cancatString([])).toEqual('');
    });

    it('should throw a TypeError when the argument is not an array', () => {
      expect(() => lib.cancatString('abc')).toThrow(TypeError);
    });
  });

  describe('Test suite for testing splitString function', () => {
    it('should split string according to divider', () => {
      expect(lib.splitString('a,b,c', ',')).toEqual(['a', 'b', 'c']);
      expect(lib.splitString('Jon Snow', ' ')).toEqual(['Jon', 'Snow']);
    });

    it('should split string into chars for an empty divider', () => {
      expect(lib.splitString('abc', '')).toEqual(['a', 'b', 'c']);
    });

    it('should return array with whole string when divider is not found', () => {
      expect(lib.splitString('abc', ';')).toEqual(['abc']);
    });
  });

  describe('Test suite for testing hasSubString function', () => {
    it('should return true if string contains substring', () => {
      expect(lib.hasSubString('Jon Snow', 'Snow')).toBe(true);
      expect(lib.hasSubString('Jon Snow', 'Jon')).toBe(true);
    });

    it('should return false if string does not contain substring', () => {
      expect(lib.hasSubString('Jon Snow', 'Stark')).toBe(false);
    });

    it('should be case sensitive', () => {
      expect(lib.hasSubString('Jon Snow', 'snow')).toBe(false);
    });

    it('should return true for an empty substring', () => {
      expect(lib.hasSubString('Jon Snow', '')).toBe(true);
    });
  });

  describe('Test suite for testing isLowerCase function', () => {
    it('should return true if char is in lower case', () => {
      expect(lib.isLowerCase('a')).toBe(true);
      expect(lib.isLowerCase('z')).toBe(true);
      expect(lib.isLowerCase('я')).toBe(true);
    });

    it('should return false if char is in upper case', () => {
      expect(lib.isLowerCase('A')).toBe(false);
      expect(lib.isLowerCase('Z')).toBe(false);
    });

    it('should return false for chars without a letter case', () => {
      expect(lib.isLowerCase('1')).toBe(false);
      expect(lib.isLowerCase('-')).toBe(false);
    });

    it('should return true only when the whole string is in lower case', () => {
      expect(lib.isLowerCase('abc')).toBe(true);
      expect(lib.isLowerCase('aBc')).toBe(false);
    });
  });
});
