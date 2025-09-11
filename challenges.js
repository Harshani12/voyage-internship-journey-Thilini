// 11. Reverse a string
const reverseString = str => str.split("").reverse().join("");
console.log("Challenge 1 (Reverse String):", reverseString("JavaScript"));

// 12. Find factorial
const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));
console.log("Challenge 2 (Factorial):", factorial(5));

// 13. Check palindrome
const isPalindrome = str => str === str.split("").reverse().join("");
console.log("Challenge 3 (Palindrome):", isPalindrome("madam"));

// 14. Find largest number in an array
const findMax = arr => Math.max(...arr);
console.log("Challenge 4 (Max Number):", findMax([2, 8, 5, 12, 3]));

// 15. Remove duplicates from array
const removeDuplicates = arr => [...new Set(arr)];
console.log("Challenge 5 (Remove Duplicates):", removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

// 16. Count vowels in a string
const countVowels = str => (str.match(/[aeiou]/gi) || []).length;
console.log("Challenge 6 (Count Vowels):", countVowels("hello world"));

// 17. Find Fibonacci sequence up to n terms
const fibonacci = n => {
  const seq = [0, 1];
  for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return seq.slice(0, n);
};
console.log("Challenge 7 (Fibonacci):", fibonacci(10));

// 18. Find sum of all numbers in array
const sumArray = arr => arr.reduce((a, b) => a + b, 0);
console.log("Challenge 8 (Sum of Array):", sumArray([1, 2, 3, 4, 5]));

// 19. Find the longest word in a sentence
const longestWord = sentence => sentence.split(" ").reduce((a, b) => a.length >= b.length ? a : b);
console.log("Challenge 9 (Longest Word):", longestWord("JavaScript ES6 introduces many new features"));

// 20. FizzBuzz (print numbers 1–20, replace multiples of 3 with "Fizz", 5 with "Buzz")
const fizzBuzz = n => {
  for (let i = 1; i <= n; i++) {
    let output = "";
    if (i % 3 === 0) output += "Fizz";
    if (i % 5 === 0) output += "Buzz";
    console.log(output || i);
  }
};

