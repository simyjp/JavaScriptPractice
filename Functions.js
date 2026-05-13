//mini program
//to reuse code


function sayHello()
{
 console.log('Hi all......')
}

sayHello()    //callling function
console.log('Welcome to functions')
sayHello()

console.log('Function with single parameter')
//function with  parameters
function sayName(name)
{
    console.log('Hi ' +name)
}
sayName('Alice')    //argument
sayName('Anju')
console.log('Function with 2 parameters')
function sayName1(name,age)
{
    console.log('Hi ' +name + ' age is : ' +age)
}
sayName1('Tom',25)    //argument
sayName1('Harry',30)

//function with return type - function gives back a value using return keyword
console.log('Function with return type')
function add(a,b)
{
    let sum = a+b
    //console.log('sum is : ' +sum)
    return sum
}
let result = add(3,4)
console.log('sum is : ' +result)
console.log('sum is : ' + add(2,3))

function add1(a,b)
{
    //let sum = a+b
    //console.log('sum is : ' +sum)
    return a+b
}
let result1 = add1(8,4)
console.log('sum is : ' +result1)
console.log('sum is : ' + add1(8,3))

function fullName(fname,lname)
{
    return fname+' ' +lname
}

let name= fullName('john', 'doe')
console.log(name)
let name1= fullName('James', 'Alex')
console.log(name1)


function fullName1(fname,lname)
{
    let fullname = fname+' ' +lname
    return fullname
}

let name2= fullName1('john1', 'doe1')
console.log(name2)
let name3= fullName1('James1', 'Alex1')
console.log(name3)

//Arrow Function
console.log("Arrow function")
console.log("Format 1")
let subtract = (c,d)=>{return c-d}
console.log(subtract(4,3))
console.log("Format 2")
let mul = (e,f)=> e*f
console.log(mul(4,3))

console.log("Variable Scope : Function Scope")
//Variable scope
//Var is function scope, var can be accessed in function
function scopeVar(){
    if(true){
        var v = 10
        console.log("Inside block : " +v)
    }
     console.log("Outside block : " +v)
    }
//console.log("Outside function : " +v)
scopeVar()

console.log("Let Scope : Block Scope")
//Let is block scope, let can be accessed  only in block
function scopeLet(){
    if(true){
        let l = 20
        console.log("Inside block : " +l)
    }
     //console.log("Outside block : " +l)
    }
//console.log("Outside function : " +l)
scopeLet()

console.log("Const Scope : Block Scope")
//Const is block scope, Const can be accessed  only in block
function scopeConst(){
    if(true){
        let c = 30
        console.log("Inside block : " +c)
    }
     console.log("Outside block : " +c)
    }
//console.log("Outside function : " +c)
scopeConst()

