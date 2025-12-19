// Employee & Tax


// The goal of this coding exam is to quickly get you off the ground with this in Object methods.
// Given name role and salary of an employee as inputs and an empty constructor function Employee.
// Your task is to complete the given empty constructor function Employee with the following properties and methods,
// Property
// Description
// name
// It should contain the name of the employee
// role
// It should contain the role of the employee in the company
// salary
// It should contain the salary of the employee per annum
// Method
// getTaxAmount
// Description
// It should calculate and return the tax to be paid by the employee based on the below-mentioned criteria
// Tax Criteria
// Salary
// >= 500000
// Tax Percentage
// 5
// Salary
// >= 1000000
// Tax Percentage
// 10
// Quick Tip
// You can use the below formula to calculate the tax,
// tax = salary taxPercentage/100

"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  const name = readLine();
  const role = readLine();
  const salary = JSON.parse(readLine());

  function Employee(name, role, salary) {
/* Please do not modify anything above this line */

    // Write your code here
    this.name = name;
    this.role = role;
    this.salary = salary;
    
    this.getTaxAmount = function () {
        let taxPercentage = 0;
        if (this.salary >= 1000000) {
            taxPercentage = 10;
        }else if (this.salary >= 500000) {
            taxPercentage = 5;
        }
        return Math.floor(this.salary * taxPercentage / 100);
    };
  }

  const employee1 = new Employee(name, role, salary);

/* Please do not modify anything below this line */

  console.log(employee1.getTaxAmount());
}