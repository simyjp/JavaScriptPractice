console.log('hello world')
var a = 'Hello All'   //string type
console.log(a) 
var num = 10         //num type
var bool = true      //boolean type
var un;                // value not defined here, so undefined type
var un1    //semicolon not needed
var nul = null        //null type or object type
var num1 = 3.4       //float type
var big = 999n       //bigint type

typeof(a)
console.log(typeof(a))
console.log(typeof(num))
console.log(typeof(bool))
console.log(typeof(un))
console.log(typeof(nul))
console.log(typeof(num1))
console.log(typeof(big))

var x = 10
console.log("The value of x is : " +x)
var  x = 20       //redeclaration is possible in var"
console.log("The updated value of x is : " +x)    
x=25
console.log("The new modified value of x is : " +x) 

let y = 85
//let y = 5   //Redeclaration is not possible in let
/*
multiple line comment
*/
console.log("The value of y is : " +y)
y = 77    // let can be updated
console.log("The new modified value of y is : " +y) 
y = "Hi"  // type is converted to string
console.log("The new modified value of y is : " +y) 

const z = 88
/*const z = 99
z = 66
const cannot be redeclared or updated
*/
console.log("The value of z is : " +z)

