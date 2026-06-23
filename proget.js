// 1. Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("hello")); // olleh


// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("hello")); // 5


// 3. Find Maximum in Array
function findMax(arr) {
    return Math.max(...arr);
}

console.log(findMax([10, 5, 20, 8])); // 20


// 4. Factorial
function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5)); // 120



console.log(factorial(5)); // 120

// Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false

// Fibonacci Sequence
function fibonacci(n) {
    const sequence = [];

    for (let i = 0; i < n; i++) {
        if (i === 0) {
            sequence.push(0);
        } else if (i === 1) {
            sequence.push(1);
        } else {
            sequence.push(sequence[i - 1] + sequence[i - 2]);
        }
    }

    return sequence;
}

console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]