import jsonData from './JsonConv.json'  with {type: "json" }//import json data
console.log(jsonData)
console.log(jsonData.name)

let student = {
    name :  "anu",
    age : 25,
    course : "playwright"
}
console.log("--------Object----")
console.log(student)        //print object
console.log("--------Print Object Property Name----")
console.log(student.name)   //print name 
console.log("--------Print Object Property Age----")
console.log(student["age"])  //print age
console.log("--------Add and Print Object Property Gender----")
student.gender = "female"  //add data to object
console.log(student.gender)

console.log(student)
console.log("--------Update Object Property Age----")
student.age = 30        //update
console.log(student)
console.log("--------Delete Object Property Course----")
delete student.course   //delete
console.log(student)
console.log("--------Nested Objects----")
let student1 = {
    name :  "anu1",
    age : 25,
    course : "playwright1",
    marks : {           //nested json : an object inside another object
        java : 34,
        js : 35,
        ts:45,
    },
    subject:["java","js","ts"],  //array
    isPassed : true,   //boolean
     fullName : function(){
        console.log("my name : " +this.name)
     }
}

console.log(student1)

console.log(student1.marks.java)
console.log(student1.subject[2])
console.log(student1.subject.slice(0,1))

let pen = {
    brand : "ABC",
    color : "red" ,
    price : 10,
    ink :  function (){
        console.log("my ink : " +this.color)
    }
}
 //pen.ink()
for(let key in pen)
{
    //console.log(key)   //prints keys only
    //console.log(pen[key])  //prints value
    //console.log(key+ ":" + pen[key])

    if(typeof pen[key] === "function")
        pen[key]();
    else
        console.log(key+ ":" + pen[key])
}
console.log("*****Format1*******")
for(let key1 in student1 )
{
    if(typeof student1[key1] === "object")
         console.log(student1[key1]);
    else if(typeof student1[key1] === "function")
        student1[key1]();
    else if(typeof student1[key1] === "array")
         console.log(student1[key1]);
    else
        console.log(key1+ ":" + student1[key1])
}

console.log("*****Format2*******")
for(let key2 in student1 )
{
      if(typeof student1[key2] === "function")
       console.log(key2 + ": " +student1[key2]() );
    else if(typeof student1  === "object")
    {
        console.log(key2 + ": ")
    for (let subobj in student1[key2])
    console.log(" " + subobj + ":" +student1[key2][subobj])
    }
    else if(Array.isArray(student1[key2]))
        {
            console.log(key + "->" + student1[key2].join(","))
        }
    else
        console.log(key2+ ":" + student1[key2])
}

console.log("----")
let user =`{
    "userName" :"AAA",
    "password" : "12312"
}`

//convert json to javascript

let jsObj = JSON.parse(user);
console.log(jsObj)
//convert javascript to json

let JSonStudent = JSON.stringify(student)
console.log(JSonStudent)

