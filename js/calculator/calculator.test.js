const calculator = require('./calculator');


test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});


test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});


test('divide 10 / 2 to equal 5', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test('divide -9 / 3 to equal -3', () => {
  expect(calculator.divide(-9, 3)).toBe(-3);
});


test('divide entre cero lanza error', () => {
  expect(() => calculator.divide(10, 0)).toThrow('No se puede dividir entre cero');
});


test('multiplica 3 * 4 to equal 12', () => {
  expect(calculator.multiplica(3, 4)).toBe(12);
});

test('multiplica -2 * 6 to equal -12', () => {
  expect(calculator.multiplica(-2, 6)).toBe(-12);
});
