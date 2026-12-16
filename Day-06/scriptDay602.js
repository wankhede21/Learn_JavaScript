let employee = {
    name: "Vaibhav",
    age: 25,
    salary: 40000,
    department: "IT"
};

console.log(employee);

employee.city = "Nashik";

console.log(employee);

employee.salary = 45000;

console.log(employee);

let { name, salary } = employee;

console.log("Name:", employee.name);
console.log("Salary:", salary);


