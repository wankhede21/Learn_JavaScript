
// Student Management System

let students = [
    { id: 1, name: "Rahul", marks: 80 },
    { id: 2, name: "Amit", marks: 35 },
    { id: 3, name: "Pooja", marks: 90 },
    { id: 4, name: "Sneha", marks: 45 },
    { id: 5, name: "Priya", marks: 25 }
];

// 1. Display all students
console.log("ALL STUDENTS");

students.forEach((student) => {
    console.log(student.name, student.marks);
});

// 2. Search student by ID
let searchStudent = students.find((student) => {
    return student.id === 3;
});

console.log("SEARCH RESULT:", searchStudent);

// 3. Filter passed students
let passedStudents = students.filter((student) => {
    return student.marks >= 40;
});

console.log("PASSED STUDENTS:", passedStudents);

// 4. Get only student names
let studentNames = students.map((student) => {
    return student.name;
});

console.log("STUDENT NAMES:", studentNames);

// 5. Calculate average marks
let totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

let average = totalMarks / students.length;

console.log("TOTAL MARKS:", totalMarks);
console.log("AVERAGE MARKS:", average);
