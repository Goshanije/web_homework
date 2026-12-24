function pickPropArray(arr, prop) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (prop in arr[i]) {
            result.push(arr[i][prop]);
        }
    }
    return result;
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];

console.log(pickPropArray(students, 'name'));


function createCounter() {
    let count = 0;
    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();
counter1();
counter1();

const counter2 = createCounter();
counter2();
counter2();


function spinWords(str) {
    return str
        .split(' ')
        .map(word => word.length >= 5 ? word.split('').reverse().join('') : word)
        .join(' ');
}

console.log(spinWords("Привет от Legacy"));
console.log(spinWords("This is a test"));


function twoSum(nums, target) {
    const map = {};
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (diff in map) {
            return [map[diff], i];
        }
        map[nums[i]] = i;
    }
    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));


function longestCommonPrefix(strs) {
    if (!strs.length) return "";
    let longest = "";
    const first = strs[0];

    for (let i = 0; i < first.length; i++) {
        for (let j = i + 2; j <= first.length; j++) {
            const sub = first.slice(i, j);
            if (strs.every(str => str.includes(sub)) && sub.length > longest.length) {
                longest = sub;
            }
        }
    }

    return longest;
}

console.log(longestCommonPrefix(["цветок", "поток", "хлопок"]));
console.log(longestCommonPrefix(["собака", "гоночная машина", "машина"]));
