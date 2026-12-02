#!/usr/bin/env node

// Operacoes suportadas: adicao (+), subtracao (-), multiplicacao (*), divisao (/), modulo (%), potencia (**) e raiz quadrada (sqrt).
function addition(first, second) {
  return first + second;
}

function subtraction(first, second) {
  return first - second;
}

function multiplication(first, second) {
  return first * second;
}

function division(first, second) {
  if (second === 0) {
    throw new RangeError('Erro: divisao por zero nao e permitida.');
  }
  return first / second;
}

function modulo(a, b) {
  if (b === 0) {
    throw new RangeError('Erro: modulo por zero nao e permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new RangeError('Erro: raiz quadrada de numero negativo nao e permitida.');
  }
  return Math.sqrt(n);
}

const operations = new Map([
  ['+', addition],
  ['-', subtraction],
  ['*', multiplication],
  ['/', division],
  ['%', modulo],
  ['**', power],
  ['sqrt', (n) => squareRoot(n)],
]);

function runCalculator(args = process.argv.slice(2)) {
  const usage = 'Uso: node src/calculator.js <numero> <operacao: + | - | * | / | % | **> <numero> | node src/calculator.js <numero> sqrt';
  const [firstOperandInput, operator, secondOperandInput, ...extraArguments] = args;

  if (!firstOperandInput || !operator) {
    throw new Error(usage);
  }

  if (operator === 'sqrt') {
    if (secondOperandInput || extraArguments.length > 0) {
      throw new Error(usage);
    }
  } else if (!secondOperandInput || extraArguments.length > 0) {
    throw new Error(usage);
  }

  if (!operations.has(operator)) {
    throw new Error(`Operacao invalida: ${operator}. Use +, -, *, /, %, ** ou sqrt.`);
  }

  const firstOperand = Number(firstOperandInput);
  const secondOperand = operator === 'sqrt' ? undefined : Number(secondOperandInput);

  if (!Number.isFinite(firstOperand) || (operator !== 'sqrt' && !Number.isFinite(secondOperand))) {
    throw new Error('Operandos invalidos: informe numeros finitos.');
  }

  return operator === 'sqrt'
    ? squareRoot(firstOperand)
    : operations.get(operator)(firstOperand, secondOperand);
}

if (require.main === module) {
  try {
    console.log(runCalculator());
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
  runCalculator,
};