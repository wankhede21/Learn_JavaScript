let patients = [
    { name: "Amit", age: 30, admitted: true },
    { name: "Priya", age: 25, admitted: false },
    { name: "Sneha", age: 40, admitted: true },
    { name: "Rohit", age: 35, admitted: false },
    { name: "Neha", age: 28, admitted: true }
];

let admittedPatients = patients.filter(patient => patient.admitted === true);

console.log("Admitted Patients:");
console.log(admittedPatients);