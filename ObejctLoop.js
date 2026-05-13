let student = {
    name :  "anu1",
    age : 25,
    course : "playwright1",
    marks : {           //nested json : an object inside another object
        java : 34,
        js : 35,
        ts:45,
    },
    subject:["java1","js1","ts1"],  //array
    isPassed : true,   //boolean
     fullName : function(){
        return(this.name)
     }
}

for(let key in student )
{
      if(typeof student[key] === "function"){
       console.log(key + " : " +student[key]());
    }
    else if(Array.isArray(student[key]))
        {
            console.log(key + "->" + student[key].join(" "))
            //console.log(student[key].join(" "))
        }
    
    else if(typeof student[key]  === "object")
    {
        console.log(key + ": ")
    for (let subobj in student[key])
    //console.log(" " + subobj + ":" +student[key][subobj])
    console.log(" " + subobj + ":" +student[key][subobj])
    }
    
    else
        console.log(key+ ":" + student[key])
}