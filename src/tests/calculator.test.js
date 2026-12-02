const {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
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

describe('modulo', () => {
  test('calcula o exemplo da imagem: 5 % 2', () => {
    expect(modulo(5, 2)).toBe(1);
  });

  test('retorna o resto da divisao', () => {
    expect(modulo(10, 3)).toBe(1);
    expect(modulo(-10, 3)).toBe(-1);
  });

  test('retorna zero quando a divisao e exata', () => {
    expect(modulo(12, 4)).toBe(0);
  });

  test('lanca erro quando o divisor e zero', () => {
    expect(() => modulo(10, 0)).toThrow(RangeError);
    expect(() => modulo(10, 0)).toThrow('Erro: modulo por zero nao e permitido.');
  });
});

describe('power', () => {
  test('calcula o exemplo da imagem: 2 elevado a 3', () => {
    expect(power(2, 3)).toBe(8);
  });

  test('eleva uma base a um expoente inteiro', () => {
    expect(power(2, 3)).toBe(8);
    expect(power(5, 0)).toBe(1);
  });

  test('suporta expoentes negativos e fracionarios', () => {
    expect(power(2, -2)).toBe(0.25);
    expect(power(9, 0.5)).toBe(3);
  });
});

describe('squareRoot', () => {
  test('calcula o exemplo da imagem: raiz quadrada de 16', () => {
    expect(squareRoot(16)).toBe(4);
  });

  test('retorna a raiz quadrada de numeros nao negativos', () => {
    expect(squareRoot(9)).toBe(3);
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(2)).toBeCloseTo(Math.sqrt(2));
  });

  test('lanca erro para numeros negativos', () => {
    expect(() => squareRoot(-1)).toThrow(RangeError);
    expect(() => squareRoot(-1)).toThrow('Erro: raiz quadrada de numero negativo nao e permitida.');
  });
});

describe('runCalculator', () => {
  test.each([
    [['2', '+', '3'], 5],
    [['10', '-', '4'], 6],
    [['45', '*', '2'], 90],
    [['20', '/', '5'], 4],
    [['5', '%', '2'], 1],
    [['10', '%', '3'], 1],
    [['2', '**', '3'], 8],
    [['16', 'sqrt'], 4],
    [['9', 'sqrt'], 3],
  ])('executa a operacao %j', (args, expected) => {
    expect(runCalculator(args)).toBe(expected);
  });

  test('rejeita operacao invalida', () => {
    expect(() => runCalculator(['2', '^', '3'])).toThrow('Operacao invalida');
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

  test('rejeita modulo por zero no fluxo do CLI', () => {
    expect(() => runCalculator(['10', '%', '0'])).toThrow('modulo por zero');
  });

  test('rejeita raiz quadrada negativa no fluxo do CLI', () => {
    expect(() => runCalculator(['-9', 'sqrt'])).toThrow('numero negativo');
  });
});
