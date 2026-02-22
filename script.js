// Project 3 - Arrays & Iteration Mastery

// Sum of numbers in an array
let num = [5, 6, 10, 100, 290];
let result = num.reduce((a, b) => a + b);
console.log(result);

// Average of arrays
let averageResult = result / num.length;
console.log(averageResult);

// Largest num in an array
let largestNum = Math.max(...num);
console.log(largestNum);

// Sort Numbers (ascending)
let ascending = [...num].sort((a, b) => a - b);
console.log(ascending);

// Descending

let descending = [...num].sort((a, b) => b - a);
console.log(descending);

// filter even numbers
let evenNumbers = num.filter((num) => num % 2 === 0);
console.log(evenNumbers);

// Merge 2 arrays

let num2 = [1, 2, 3, 4, 5];

let mergedArrays = num.concat(num2);
console.log(mergedArrays);

let merged = num.join(num2);
console.log(merged);
