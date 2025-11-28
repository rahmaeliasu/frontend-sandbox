// ARRAYS allows you to hold "lists" of data

const carbonCopy = ["Rahma", "Eli", "Franky", "Rose", "Brown"];
console.log(carbonCopy);

/*
const nums = [1, 2, 3, 4, 5, 6, 7];
console.log(nums);

const multidimensionalArray = [
  [1, 2, 3],
  [3, 4, 5],
  [6, 7, 8],
];
*/

console.log("================================")

for (let i = 0; i < carbonCopy.length; i++){
    console.log(
        'Email sent to, ' + carbonCopy[i] + '!'
    );
}

console.log("================================");

carbonCopy.push('Ben')
console.log('New CC:', carbonCopy)

carbonCopy.pop()
console.log('Back to Previous CC:', carbonCopy)
