console.log(a)

var a = 10

//Hoisting : js prepares variables and functions before running the code
sayHi()             //function call before declaration, function are stored in memory
function sayHi(){
    console.log("Hi")
}

 console.log(b)
 let b = 8;    //reference error let and const are not hoisted
console.log(c)
let c = 81; 