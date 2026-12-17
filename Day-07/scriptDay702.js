//create an array of cities and print it on console
let cities = ["Mumbai", "Pune", "Delhi", "Nashik", "Chennai"];

console.log(cities);

//create an array of fruits and print the first element
let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits[0]);

// Adding new element to the array
fruits.push("Grapes");

fruits.push("Orange");

console.log(fruits);

//Removing last element from the array

fruits.pop();

console.log(fruits);


//use map function to create a new array with modified values
let numbers = [10, 20, 30, 40, 50];

let result = numbers.map((num) => num * 5);

console.log(result);


