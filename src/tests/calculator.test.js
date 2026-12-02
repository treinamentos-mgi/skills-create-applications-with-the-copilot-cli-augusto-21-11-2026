const {
  addition,
  subtraction,
  multiplication,
  division,
  runCalculator,
} = require('../calculator');

describe('addition', () => {
  test('soma os exemplos de operacoes basicas', () => {
    expect(addition(2, 3)).toBe(5);
  });

  test('soma numeros negativos e decimais', () => {
    expect(addition(-10, 4)).toBe(-6);
    expect(addition(1.5, 2.25)).toBe(3.75);
  });

  test('soma com zero', () => {
    expect(addition(0, 0)).toBe(0);
    expect(addition(7, 0)).toBe(7);
  });
});

describe('subtraction', () => {
  test('subtrai os exemplos de operacoes basicas', () => {
    expect(subtraction(10, 4)).toBe(6);
  });

  test('subtrai numeros negativos e decimais', () => {
    expect(subtraction(-3, -8)).toBe(5);
    expect(subtraction(5.5, 2.25)).toBe(3.25);
  });

  test('subtrai para obter zero', () => {
    expect(subtraction(9, 9)).toBe(0);
  });
});

describe('multiplication', () => {
  test('multiplica os exemplos de operacoes basicas', () => {
    expect(multiplication(45, 2)).toBe(90);
  });

  test('multiplica numeros negativos e decimais', () => {
    expect(multiplication(-4, 3)).toBe(-12);
    expect(multiplication(1.5, 2)).toBe(3);
  });

  test('retorna zero ao multiplicar por zero', () => {
    expect(multiplication(999, 0)).toBe(0);
  });
});

describe('division', () => {
  test('divide os exemplos de operacoes basicas', () => {
    expect(division(20, 5)).toBe(4);
  });

  test('divide numeros negativos e decimais', () => {
    expect(division(-12, 3)).toBe(-4);
    expect(division(7.5, 2.5)).toBe(3);
  });

  test('divide zero por um numero diferente de zero', () => {
    expect(division(0, 8)).toBe(0);
  });

  test('lanca erro quando o divisor e zero', () => {
    expect(() => division(10, 0)).toThrow(RangeError);
    expect(() => division(10, 0)).toThrow('Erro: divisao por zero nao e permitida.');
  });

  test('tambem lanca erro para -0', () => {
    expect(() => division(10, -0)).toThrow(RangeError);
  });
});

describe('runCalculator', () => {
  test.each([
    [['2', '+', '3'], 5],
    [['10', '-', '4'], 6],
    [['45', '*', '2'], 90],
    [['20', '/', '5'], 4],
  ])('executa a operacao %j', (args, expected) => {
    expect(runCalculator(args)).toBe(expected);
  });

  test('rejeita operacao invalida', () => {
    expect(() => runCalculator(['2', '%', '3'])).toThrow('Operacao invalida');
  });

  test('rejeita operandos nao numericos', () => {
    expect(() => runCalculator(['abc', '+', '3'])).toThrow('Operandos invalidos');
  });

  test('rejeita argumentos incompletos ou extras', () => {
    expect(() => runCalculator(['2', '+'])).toThrow('Uso:');
    expect(() => runCalculator(['2', '+', '3', 'extra'])).toThrow('Uso:');
  });

  test('rejeita divisao por zero no fluxo do CLI', () => {
    expect(() => runCalculator(['10', '/', '0'])).toThrow('divisao por zero');
  });
});
