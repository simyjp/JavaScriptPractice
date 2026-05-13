function SD1(name,age)
{
    console.log("The name is " + name)
    age()
   
}
function stdAge()
{
    console.log("The age is 20 ")
}
//SD1("Jerry", stdAge,)
function SD2(course, division)
{
    console.log("The course is " + course)
    division()
}
SD2("Playwright",StdDiv)

function StdDiv(){
    console.log("The division is B")
}


function SD3(Day)
{
    console.log("The Day is Wednesday")
    
}
SD3()

SD1("Jerry", 20,function(){
   stdAge(function(){
    SD2(function(){
        SD3(function(){
            console.log("The Student details printed successfully")
        })
    })

})
})
