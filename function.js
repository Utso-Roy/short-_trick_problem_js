//function length hoy koyta peramitter hoy tar upor but peramittere jodi default value
// thake tahole pore theke r count hobe na example..
// function abc(a, b, c) {}
// function pqr(p, q = 0, r) {}
// console.log(abc.length, pqr.length);


// javaScript-এ কমা অপারেটর একাধিক expression চালায়, কিন্তু শেষ expression-এর value return করে।
function addNum (){
    console.log("add")
    return 100+100
}
function subNum() {
    console.log("sub")
    return 200-200
}
let a = (addNum(), subNum())
console.log(a)

//output - add,sub,0

