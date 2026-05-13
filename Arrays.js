//collection of data

let numbers=[1,2,3,4,5]  //lengith of array is 5

let fruits = ["apple","banana","orange"]

console.log(numbers)
console.log("Element in the 3rd index is : " +numbers[3])
numbers[2]=4
console.log("After Updating element in 2nd index of array : ")
console.log(numbers)
console.log("Number of elements in Array Numbers is : " +numbers.length)

console.log(fruits)
console.log("Element in the 1st index is : " +fruits[1])
fruits[0]="kiwi"
console.log("After Updating element in 0th index of array : ")
console.log(fruits)
console.log("Number of elements in Array Fruits is : " +fruits.length)

console.log("-------using for loop------")
for(let i=0;i< numbers.length; i++)
    {
        console.log(numbers[i])
}

for(let i=0;i< fruits.length; i++)
    {
        console.log(fruits[i])
}

console.log("Hai \n hai")

console.log("-------using for of loop------")
for(let n of numbers)
    console.log(n)

for(let n of fruits)
    console.log(n)
console.log("-------using different methods------")
let arr = [1,2]
console.log(arr)
console.log("Number of elements in Array Arr is : " +arr.length)
arr.push(4)         //to add an element at the end
console.log(arr)
console.log("Number of elements in Array Arr is : " +arr.length)
arr.pop()            //to remove the element at the end
console.log(arr)
console.log("Number of elements in Array Arr is : " +arr.length)
arr.unshift(8)      //to add an element at the beginning
console.log(arr)
console.log("Number of elements in Array Arr is : " +arr.length)
arr.shift()         //to remove the element at the beginning
console.log(arr)
console.log("Number of elements in Array Arr is : " +arr.length)

let arr1=[1,2,4,5,6]
console.log(arr1)
console.log(arr1.indexOf(5))  //it returns index
console.log(arr1.includes(4))  //returns true or false based on whether element is present in array
console.log(arr1.includes(3))
let subArr = arr1.slice(2,4)  //starting index and ending index
console.log(subArr)           //start index is inclusive and end index is exclusive
console.log(arr1.slice(2,5))
console.log(arr1)
//let b= arr1.splice(2,2,8)
/*console.log("after splicing: " +arr1.splice(2,2,8))   //replace the element in the index mentioned
console.log(arr1)*/
arr1.splice(2,2,8,9,10)
console.log("after splicing: "+ '"' +arr1 + '"') 

console.log("-------map method example1------")
let c=[1,4,6,8,3]
let doubleArray = c.map((x)=> x*2)  //to create a new array
console.log("Original Array : " +c)
console.log("New Array : " +doubleArray)

console.log("-------map method example2------")
let nums = [10,20,30]
let newArr = nums.map((nums)=> nums+=5)
console.log("Original Array : " +nums)
console.log("New Array : " +newArr)

console.log("-------filter method example1------")  //to keep values that meet the condition
let num = [10,20,30,5,1,3,8,9,97]
let filterArr = num.filter((q=>q>10))
console.log("Original Array : " +num)
console.log("New Array : " +filterArr)

console.log("-------filter method example2------")  //to keep values that meet the condition
let num1 = [10,20,30,5,1,3,8,9,97]
let filterArr1 = num.filter((z=>(z%2==0)))
console.log("Original Array : " +num1)
console.log("New Array : " +filterArr1)

console.log("-------sum of elements------")
let numArr = [10,20,30,5,1,3,8]
let sum1=0
for(let i=0;i<numArr.length;i++)
{
    sum1+=numArr[i]
}

console.log("Sum of elements in array is : " +sum1)

console.log("-------reduce method to add elements in array------")
let red = [1,2,3,4]
console.log("Sum of elements :" +red.reduce((sum2,val)=>sum2+val, 0))

console.log("-------reduce method to multiply elements in array------")
let red1 = [1,2,3,4]
console.log("Product of elements :" +red1.reduce((sum3,val1)=>sum3*val1, 1))