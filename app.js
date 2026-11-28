"use strict";

const inputA = document.getElementById("input-a");
const inputB = document.getElementById("input-b");
const inputCin = document.getElementById("input-cin");

const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");

const outputSum = document.getElementById("output-sum");
const outputCarry = document.getElementById("output-carry");

const sumExplained = document.getElementById("sum-explained");
const sumResult = document.getElementById("sum-result");
const carryExplained = document.getElementById("carry-explained");
const carryResult = document.getElementById("carry-result");

function calculate() {
    let a = Number(inputA.value);
    let b = Number(inputB.value);
    let cin = Number(inputCin.value);

    let sum = a ^ b ^ cin;
    let carry = (a & b) | (b & cin) | (a & cin);

    outputSum.textContent = sum;
    outputCarry.textContent = carry;

    sumExplained.textContent = `Sum = ${a} XOR ${b} XOR ${cin}`;
    sumResult.textContent = `Sum = ${sum}`;

    carryExplained.textContent =
        `Carry = (${a} AND ${b}) OR (${b} AND ${cin}) OR (${a} AND ${cin})`;
    carryResult.textContent = `Carry = ${carry}`;
}

function reset() {
    inputA.value = "0";
    inputB.value = "0";
    inputCin.value = "0";

    calculate();
}

calculateBtn.addEventListener("click", calculate);
resetBtn.addEventListener("click", reset);

calculate();
