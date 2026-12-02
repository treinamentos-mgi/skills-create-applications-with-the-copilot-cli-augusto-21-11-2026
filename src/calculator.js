#!/usr/bin/env node

// Operacoes suportadas: adicao (+), subtracao (-), multiplicacao (*) e divisao (/).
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

const operations = new Map([
  ['+', addition],
  ['-', subtraction],
  ['*', multiplication],
  ['/', division],
]);

function runCalculator(args = process.argv.slice(2)) {
  const [firstOperandInput, operator, secondOperandInput, ...extraArguments] = args;
  const usage = 'Uso: node src/calculator.js <numero> <operacao: + | - | * | /> <numero>';

  if (!firstOperandInput || !operator || !secondOperandInput || extraArguments.length > 0) {
    throw new Error(usage);
  }

  if (!operations.has(operator)) {
    throw new Error(`Operacao invalida: ${operator}. Use +, -, * ou /.`);
  }

  const firstOperand = Number(firstOperandInput);
  const secondOperand = Number(secondOperandInput);

  if (!Number.isFinite(firstOperand) || !Number.isFinite(secondOperand)) {
    throw new Error('Operandos invalidos: informe dois numeros finitos.');
  }

  return operations.get(operator)(firstOperand, secondOperand);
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
  runCalculator,
};