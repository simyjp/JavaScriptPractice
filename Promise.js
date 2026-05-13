console.log("hi all 1")
console.log("hi all 2")
console.log("hi all 3")
console.log("hi all 4")
console.log("hi all 5")
//synchronous
//promise : used to handle asynchronous code
//syntax of promise
/*let promise = new Promise((resolve, reject)=>{
    //code
})*/
/*
new Promise -- create a promise object
resolve - success
reject - failure
*/
/*
Promise.then((message)=>{
    //code to handle success
})
.catch(()=>{
    //code to handle failure
})*/

let num=11
let checkEven = new Promise((resolve,reject)=>{
    if(num%2==0)
        resolve("Even number")
    else
        reject("Odd number")
})

checkEven.then((msg)=>{
        console.log(msg)
    })
.catch((err)=>{
 console.log(err)
})
/*if(num%2==0)
    console.log("Even number")
else
    console.log("Odd number")*/