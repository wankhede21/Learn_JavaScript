let employeeName = "Vaibhav";
let salary = 40000;

let bonus = 0;

if (salary > 50000) {

    bonus = salary * 0.20;

}
else if (salary > 30000) {

    bonus = salary * 0.10;

}
else {

    bonus = salary * 0.05;

}

let totalSalary = salary + bonus;

console.log("Employee:", employeeName);
console.log("Basic Salary:", salary);
console.log("Bonus:", bonus);
console.log("Total Salary:", totalSalary);