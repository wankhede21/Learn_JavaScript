
// Employee Management System

let employees = [
    { id: 101, name: "Rahul", salary: 50000 },
    { id: 102, name: "Amit", salary: 60000 },
    { id: 103, name: "Pooja", salary: 70000 },
    { id: 104, name: "Sneha", salary: 55000 },
    { id: 105, name: "Priya", salary: 45000 }
];

// 1. Display all employees
console.log("ALL EMPLOYEES");

employees.forEach((employee) => {
    console.log(employee.name, employee.salary);
});

// 2. Search employee by ID
let searchEmployee = employees.find((employee) => {
    return employee.id === 103;
});

console.log("SEARCH RESULT:", searchEmployee);

// 3. Filter employees by salary
let highEarners = employees.filter((employee) => {
    return employee.salary > 55000      ;
});

console.log("HIGH EARNERS:", highEarners);

// 4. Get only employee names
let employeeNames = employees.map((employee) => {
    return employee.name;
});

console.log("EMPLOYEE NAMES:", employeeNames);

// 5. Calculate average salary
let totalSalary = employees.reduce((total, employee) => {
    return total + employee.salary;
}, 0);

let average = totalSalary / employees.length;

console.log("TOTAL SALARY:", totalSalary);
console.log("AVERAGE SALARY :", average);
