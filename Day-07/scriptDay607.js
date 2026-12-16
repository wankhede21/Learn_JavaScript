let students = ["Vaibhav", "Rahul", "Amit"];

console.log(students[0]); // Vaibhav
console.log(students[1]); // Rahul
console.log(students[2]); // Amit


// Adding new element to the array
let fruits = ["Apple", "Banana"];

fruits.push("Mango");

console.log(fruits);

// Removing last element from the array
fruits.pop();

console.log(fruits);

// Checking if an element exists in the array
console.log(fruits.includes("Apple"));
console.log(fruits.includes("Orange"));

// Iterating over the array using forEach
students.forEach(function(student) {
    console.log(student);
});
// Using map to create a new array with modified values
let numbers = [10, 20, 30, 40];

let result = numbers.map(function(num) {
    return num * 2;
});

console.log(result);

