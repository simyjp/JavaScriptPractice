let a = 10          //global variable

var b = 30          //global variable

const c = 40        //global variable
function test(){
      console.log("Value of a is :  " + (a+5))
      console.log("Value of b is :  " +b)
      console.log("Value of c is :  " +c)
}

test()

function test2()
{
    console.log("Value of a is :  " + (a+10))
    console.log("Value of b is :  " +b)
    console.log("Value of c is :  " +c)
}

test2()

console.log("Value of a is :  " +a)
console.log("Value of b is :  " +b)
console.log("Value of c is :  " +c)