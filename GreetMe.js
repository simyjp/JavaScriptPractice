function greetMe(name){
    console.log("good morning " +name)
}

//greetMe("Alice")                //simple function

function greetHi(name, callBack){
     console.log("good morning " +name)
    callBack()
}
function greetHi1(name, callBack){
     console.log("good morning " +name)
    callBack("BB")
}

function greetBye(){
    console.log("GoodBye")
}

greetHi("Simy",greetBye)            //passing function as an argument of another function
greetHi1("ABC",greetMe)