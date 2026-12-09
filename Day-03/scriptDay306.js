//Display all students using for loop
let students = [
    { name: "Rahul", marks: 80 },   
    { name: "Amit", marks: 75 },
    { name: "Pooja", marks: 90 },
    { name: "Sneha", marks: 85 },
    { name: "Priya", marks: 70 }
];
for (let student of students) {
    console.log("Student:", student.name);
    console.log("Marks:", student.marks);
}