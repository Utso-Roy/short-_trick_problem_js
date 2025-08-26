// const arr = [, , ,]
// console.log(arr.length)

// const arr2 = [[1234], [12345]]
// console.log(arr2.length)
// const arr3 = [1, 2, 3, 4]
// console.log(arr3.length)

// const arr4 = [1, 4, 5, 526, 7, 89, 5]
// console.log(arr4.sort())

// const arr = [1, 4, 5, 526, 7, 89, 5]
// console.log(arr.slice(1,5))

// console.log(arr.splice(1, 3))
// console.log(arr)

// console.log(arr.splice(2,3,  "utso" ,'roy','ur'))
// console.log(arr)

// array remove
//full array ke remove korer upay

// console.log(arr.splice(0,arr.length))
// console.log(arr)

//array index ber korbe
// console.log(arr.indexOf(5))

// let arr1 = [1, 2, 3]; // memory তে নতুন array তৈরি হলো
// let arr2 = arr1;      // arr2 একই reference ধরছে

// arr2.push(4);

// console.log(arr1);    // [1, 2, 3, 4]
// console.log(arr2);    // [1, 2, 3, 4]

// array comparison

// JavaScript এ objects (array, function, object literal) compare করার সময় value না, reference compare হয়।
// অর্থাৎ মেমরির ঠিকানা মিলছে কি না, সেটা দেখা হয়।
// প্রতিবার তুমি [] লিখলে, নতুন array তৈরি হয়, নতুন memory address পায়।

// console.log([] === [])
// console.log([] == [])

// let arr = [1, 4, 5, 526, 7, 89, 5];

// console.log(arr.reduce((item) => (item = 2)));

// let arr = 5
// let arr2 = 10
// [a, b] = [b, a]
// console.log(a,b)
// let arr1 = [1, 2, 3];
// let arr2 = [1, 2, 3];

// console.log(JSON.stringify(arr1) === JSON.stringify(arr2));
// every method tokhonei kaz kore jokhon ekta array  protek valu condition mane chole

// let arr = [2, 4, 6, 8, 10]

// console.log(arr.every(a=> a%2==0))

// some method kaz kore ekta condition thik holei true return kore
// let arr = [1, 3, 4, 5, 6]
// console.log(arr.some(a=>a*2))

// arr.forEach((a, index) => {
//     setInterval(() => {
//         console.log(a);
//     }, 3000 * index);
// });

// console.log(![]) -- output- false


// let arr = [2, 3, 4, 6, 4,]
// const [a, b, c] = arr
// console.log(a,b,c)

let a = [1, 2, 3]
let b = [1, 2, 3]

console.log(b.splice(1, 0, "utso"))
console.log(b)
console.log(a == b)

let d = 1
let c = 1
console.log(d == c)

