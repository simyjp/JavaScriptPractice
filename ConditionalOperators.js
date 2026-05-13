/*
if(condition)  //simple if statement
{
code to be executed if condition is true
}
*/

let age = 23
if(age>=18)
{
    console.log("ABC is an adult")
}


/*
if(condition)  
{
code to be executed if condition is true
}
else
  {
code to be executed if condition is false
}  
*/

let age1 = 3
if(age1>=18)
{
    console.log("XYZ is an adult")
}
else 
    {
    console.log("PQY is a minor")
}

/*

if(condition1)   
{
code to be executed if condition1 is true
}
else if(condition2)
  {
code to be executed if condition2 is true
}  
else if(condition3)
  {
code to be executed if condition3 is true
}  
else
     {
code to be executed if condition is false
}  
*/

let mark = 90
if(mark>=90)
{
    console.log("Grade A")
}
else if(mark>=75)
{
    console.log("Grade B")
}
else if(mark>=60)
{
    console.log("Grade C")
}
else if(mark>=40)
{
    console.log("Grade D")
}
else
{
    console.log("Failed")
}

/*
switch(expression)  //multiple cases
{
    case value1:
        //code to be executed if expression matches value1
        break;

    case value2:
        //code to be executed if expression matches value2
        break;

    case value3:
        //code to be executed if expression matches value3
        break;

    default:
        //code to be executed if expression doesn't match any cases
}
        */

let day =3
switch(day){
    case 1 :
        console.log("Monday")
        break;
    case 2 :
        console.log("Tueday")
        break;
    case 3 :
        console.log("Wednesday")
        break;
    case 4 :
        console.log("Thursday")
        break;
    case 5 :
        console.log("Friday")
        break;
     case 6 :
        console.log("Saturday")
        break;
    case 7 :
        console.log("Sunday")
        break;
    default:
        console.log("Enter a valid day")
        break;
}

let color = "yellow"
switch(color){
    case "red" :
        console.log("stop")
        break;
    case "green" :
        console.log("start")
        break;
    case "yellow" :
        console.log("get ready")
        break;
    default:
        console.log("Enter a valid color")
        break;
}

let vowels = "u"
switch(vowels){
    case "a" :
    case "e":
    case "i" :
    case "o":
    case "u":
        console.log("Is a vowel")
        break;
    default:
        console.log("Is a consolant")
        break;
}

let day1 =3
switch(day1){
    case 1 :
        console.log("Monday")
        
    case 2 :
        console.log("Tueday")
        
    case 3 :
        console.log("Wednesday")
         
    case 4 :
        console.log("Thursday")
        
    case 5 :
        console.log("Friday")
         
     case 6 :
        console.log("Saturday")
         
    case 7 :
        console.log("Sunday")
        
    default:
        console.log("Enter a valid day")
        
}

/*
Ternary operator
condition ? value_if_true : value_if_false
*/

let age2 = 7
let res = age2 >=18 ? "you are an adult" : "you are a minor"
console.log(res)

let age3 = 75
age3 >=18 ? console.log("you are an adult") : console.log("you are a minor")
