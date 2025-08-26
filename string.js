// let str = "this is bangladesh";
// let capital = str.split(" ").map(word=>word.charAt(0).toUpperCase()+ word.slice(1))
// console.log(capital)

// 1. isNaN() কী করে?

// isNaN(value) চেক করে valueটি number না কি না।

// যদি value number না হয় বা invalid number হয় → true

// যদি value valid number হয় → false

// console.log(isNaN(NaN));      // true
// console.log(isNaN(123));      // false
// console.log(isNaN("abc"));    // true
// console.log(isNaN("123"));    // false (convert হয়ে number হয়েছে)
// console.log(isNaN(true));     // false (true → 1)

// দুইটি NaN হলেও JavaScript দেখে value কি match করে না, reference বা value match concept apply করা হয় না → সবসময় false
// console.log(NaN === NaN)
// console.log(NaN == NaN)

// var a = 10

// console.log(++a)

// console.log(a++)
// console.log(a)

// let str = 'Bangladesh'
// console.log(str.length)
// let res = ' '

// for (let i = str.length - 1; i >= 0; i--){
//     res = res + str[i]
// }
// console.log(res)

console.log("4" + 3 + 7);
console.log(7 + 5 + 9 + "4");
console.log(7 + "5" + 4);
