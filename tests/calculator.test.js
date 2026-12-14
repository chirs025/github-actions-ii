import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('adds positive numbers', () => {
    assert.equal(add(2, 3), 5);
});

test('adds negative and positive numbers', () => {
    assert.equal(add(-2, 1), -1);
});

test('adds two negative numbers', () => {
    assert.equal(add(-5, -3), -8);
});

test('adds zero', () => {
    assert.equal(add(4, 0), 4);
});

test('subtracts positive numbers', () => {
    assert.equal(subtract(9, 4), 5);
});

test('subtracts a negative number', () => {
    assert.equal(subtract(5, -3), 8);
});

test('subtracts from a negative number', () => {
    assert.equal(subtract(-5, 3), -8);
});

test('subtracts two negative numbers', () => {
    assert.equal(subtract(-5, -3), -2);
});

test('multiplies positive numbers', () => {
    assert.equal(multiply(4, 3), 12);
});

test('multiplies a negative number', () => {
    assert.equal(multiply(-4, 3), -12);
});

test('multiplies two negatives', () => {
    assert.equal(multiply(-4, -3), 12);
});

test('multiplies by zero', () => {
    assert.equal(multiply(4, 0), 0);
});

test('divides positive numbers', () => {
    assert.equal(divide(12, 3), 4);
});

test('divides negative numbers', () => {
    assert.equal(divide(-12, 3), -4);
});

test('divides two negatives', () => {
    assert.equal(divide(-12, -3), 4);
});

test('divides with fractional result', () => {
    assert.equal(divide(5, 2), 2.5);
});

test('divides zero by nonzero', () => {
    assert.equal(divide(0, 5), 0);
});

test('rejects division by zero', () => {
    assert.throws(() => divide(5, 0), {
        name: 'RangeError',
        message: 'Cannot divide by zero'
    });
});

test('rejects zero divided by zero', () => {
    assert.throws(() => divide(0, 0), RangeError);
});
