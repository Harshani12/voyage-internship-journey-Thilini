// 1. Arrow Function
const add = (a, b) => a + b;
console.log("Arrow Function:", add(5, 3));

// 2. Destructuring (Object)
const user = { name: "Alex", age: 25 };
const { name, age } = user;
console.log("Destructuring Object:", name, age);

// 3. Destructuring (Array)
const colors = ["red", "green", "blue"];
const [first, second] = colors;
console.log("Destructuring Array:", first, second);

// 4. Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log("Spread Operator:", arr2);

// 5. Rest Parameter
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log("Rest Parameter:", sum(1, 2, 3, 4));

// 6. Promise Example
const fetchData = () =>
  new Promise((resolve) => setTimeout(() => resolve("Data loaded"), 1000));

fetchData().then((msg) => console.log("Promise:", msg));

// 7. Async/Await Example
const asyncExample = async () => {
  const result = await fetchData();
  console.log("Async/Await:", result);
};
asyncExample();

// 8. Map Example
const numbers = [1, 2, 3];
const squares = numbers.map(n => n * n);
console.log("Map:", squares);

// 9. Filter Example
const evens = numbers.filter(n => n % 2 === 0);
console.log("Filter:", evens);

// 10. Reduce Example
const total = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Reduce:", total);
