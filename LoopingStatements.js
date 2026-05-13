/*for(int initialization;condition ; updation (incr/decr))
{
    code
}
    */

for(let i=1;i<=5;i++)
{
    console.log(i)
    console.log("HI")
}

console.log("--------------")
for(let i=1;i<=5;++i)
{
    console.log(i)
}

let k=5
console.log("post increment : ",k++)
console.log(k)
console.log("pre increment : ", ++k)
console.log("pre increment : "  + ++k)

/*while loop

initialization;
while(condition)
{
code
updation
}
*/

let i=1
while(i<=5)
{
    console.log(i)
    i++
}

//run at least once even if condition is false
/*
initialization;
do
{
code
updation
}while(condition)
*/

console.log("--------------")
let y=1
do
{
    console.log(y)
    y++
}while(y<=5)
console.log("--------------")
let z=6
do
{
    console.log(z)
    z++
}while(z<=5)

//for in loop(used for objects)
//for of loop(used for array)

//Jumping statements
//break - immediate exit the loop
//continue - skip the current code and continue the execution
console.log("break statement")
for(let i=5;i<=10;i++)
{
    if(i==8)
        break;
    console.log(i)
}
console.log("continue statement")
for(let i=5;i<=10;i++)
{
    if(i==8)
        continue; 
    console.log(i)
}

console.log("Print Odd numbers between 1 and 10")
for(let i=1;i<=10;i++)
{
    if(i%2==0)
        continue; 
    console.log(i)
}