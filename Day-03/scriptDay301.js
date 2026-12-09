// Calculate total and average marks of students
let students = [
    { name: "Rahul", marks: 80 },
    { name: "Amit", marks: 75 },
    { name: "Pooja", marks: 90 },
    { name: "Sneha", marks: 85 },
    { name: "Priya", marks: 70 }
];

let totalMarks = 0;

for (let student of students) {

    console.log("Student:", student.name);
    console.log("Marks:", student.marks);

    totalMarks = totalMarks + student.marks;
}

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", totalMarks / students.length);