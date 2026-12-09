// Employee details
let employeeName = "Vaibhav";
let basicSalary = 40000;

// Calculate bonus
function calculateBonus(salary) {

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

    return bonus;
}

// Calculate total salary
const calculateTotalSalary = (salary, bonus) => {
    return salary + bonus;
};

// Display employee details
function displayEmployee() {

    let bonus = calculateBonus(basicSalary);

    let totalSalary = calculateTotalSalary(
        basicSalary,
        bonus
    );

    console.log("Employee Name:", employeeName);
    console.log("Basic Salary:", basicSalary);
    console.log("Bonus:", bonus);
    console.log("Total Salary:", totalSalary);
}

// Function calling
displayEmployee();