

//Push------------------------------> Push is used to push the element in the array
// const animals = ["pigs", "goats", "sheep"];

// const count = animals.push("cows");
// console.log(count);
// // Expected output: 4
// console.log(animals);
// // Expected output: Array ["pigs", "goats", "sheep", "cows"]

// animals.push("chickens", "cats", "dogs");
// console.log(animals);
// // Expected output: Array ["pigs", "goats", "sheep", "cows", "chickens", "cats", "dogs"]


//Pop------------------------------> Pop is used to remove the last element from the array
// const plants = ["broccoli", "cauliflower", "cabbage", "kale", "tomato"];

// console.log(plants.pop());
// // Expected output: "tomato"

// console.log(plants);
// // Expected output: Array ["broccoli", "cauliflower", "cabbage", "kale"]

// plants.pop();

// console.log(plants);
// // Expected output: Array ["broccoli", "cauliflower", "cabbage"]


//Shift ---------------------> Shifts used to remove the first element from the array


// const array = [1, 2, 3];

// const firstElement = array.shift();

// console.log(array);
// // Expected output: Array [2, 3]

// console.log(firstElement);
// // Expected output: 1

//unshift-------------------> Unshift is  method of Array instances adds the specified elements to the beginning of an array and returns the new length of the array.

// const array = [1, 2, 3];

// console.log(array.unshift(4, 5));
// // Expected output: 5

// console.log(array);
// // Expected output: Array [4, 5, 1, 2, 3]

//slice()------------------>  start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.

// const animals = ["ant", "bison", "camel", "duck", "elephant"];

// console.log(animals.slice(1));
// // Expected output: Array ["camel", "duck", "elephant"]

// console.log(animals.slice(2, 4));
// // Expected output: Array ["camel", "duck"]

// console.log(animals.slice(1, 5));
// // Expected output: Array ["bison", "camel", "duck", "elephant"]

// console.log(animals.slice(-2));
// // Expected output: Array ["duck", "elephant"]

// console.log(animals.slice(2, -1));
// // Expected output: Array ["camel", "duck"]

// console.log(animals.slice());
// // Expected output: Array ["ant", "bison", "camel", "duck", "elephant"]

//Splice() ---------------------> The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements

// const months = ["Jan", "March", "April", "June"];
// months.splice(1,4, "Feb");
// // Inserts at index 1
// console.log(months);
// // Expected output: Array ["Jan", "Feb", "March", "April", "June"]


// Map()
// const array = ["1","5","3","4"]

// const mapArray = array.map((x) => x * 2)

// console.log(mapArray)

// Filter()
// const words = ["spray", "elite", "exuberant", "destruction", "present"];

// const result = words.filter((word) => word.length > 6);

// console.log(result);
// Expected output: Array ["exuberant", "destruction", "present"]



// reduce()
// const array = [1, 2, 3, 4];

// // 0 + 1 + 2 + 3 + 4
// const initialValue = 0;
// const sumWithInitial = array.reduce(
//   (accumulator, currentValue) => accumulator + currentValue,
//   initialValue,
// );

// console.log(sumWithInitial);
// // Expected output: 10


// Write a function to filter even numbers from an array

function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// Example usage:
const numbers = [1, 2, 3, 4, 5, 6];
console.log(filterEvenNumbers(numbers)); // [2, 4, 6]


