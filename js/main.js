let str = "123";
let num = Number(str);
let result = num + 7;
// console.log(result);

let value = 1;

if (!value) {
  console.log("Invalid");
} else {
  console.log("Valid");
}
// .....

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  //   console.log(i);
}
// .........

let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(function (num) {
  return num % 2 === 0;
});

// console.log(evenNumbers);
// .........
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let mergedArray = [...arr1, ...arr2];

// console.log(mergedArray);
function getDay(num) {
  let day;

  switch (num) {
    case 1:
      day = "Sunday";
      break;
    case 2:
      day = "Monday";
      break;
    case 3:
      day = "Tuesday";
      break;
    case 4:
      day = "Wednesday";
      break;
    case 5:
      day = "Thursday";
      break;
    case 6:
      day = "Friday";
      break;
    case 7:
      day = "Saturday";
      break;
    default:
      day = "Invalid number";
  }

  return day;
}

// console.log(getDay(2));

let arr = ["a", "ab", "abc"];

let lengths = arr.map(function (str) {
  return str.length;
});

// console.log(lengths);

function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}

// console.log(checkDivisible(15));

const square = (num) => num * num;

// console.log(square(5));

function formatPerson(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}

const person = { name: "John", age: 25 };

// console.log(formatPerson(person));
// .................
function sum(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

// console.log(sum(1, 2, 3, 4, 5));

// .................
function delayedSuccess() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}


// delayedSuccess().then(message => console.log(message));
function findLargest(arr) {
    return Math.max(...arr);
}

let numbers2 = [1, 3, 7, 2, 4];
// console.log(findLargest(numbers2));

function getObjectKeys(obj) {
    return Object.keys(obj);
}

const person2 = { name: "John", age: 30 };
// console.log(getObjectKeys(person2));

function splitWords(str) {
    return str.split(" ");
}

const sentence = "The quick brown fox";
// console.log(splitWords(sentence));
//........................................... 



// forEach

// Usage: A method specifically for arrays.

// Iteration: Executes a callback function for each element in the array.

// Cannot use break or continue: You can’t stop or skip elements.

// Return value: Always undefined.

// ............

// for...of

// Usage: A general loop that works on any iterable, like arrays, strings, Sets, Maps.

// Iteration: Loops through each element of the iterable directly.

// Can use break and continue: Allows stopping or skipping elements.

// Return value: Nothing, but more flexible than forEach.

//................
// Hoisting

// JavaScript moves declarations to the top of their scope.

// var variables are hoisted and initialized with undefined.

// Functions are fully hoisted.

// .....................
// 2

// Temporal Dead Zone (TDZ)

// The period before let or const is initialized.

// Accessing the variable during TDZ causes ReferenceError.

// ...................
// 3
// == (Loose Equality)

// Compares values only.

// Performs type coercion if the types are different.
// === (Strict Equality)

// Compares both value and type.

// No type coercion; types must match.

// .....................
// 5
// Type Conversion (Explicit)

// Definition: You manually convert a value from one type to another using functions like Number(), String(), Boolean().

// You control it.
// Type Coercion (Implicit)

// Definition: JavaScript automatically converts types when performing operations.

// Happens behind the scenes.