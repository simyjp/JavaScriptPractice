function Counter1(){
    let count = 100
    function getCount(){  
                count++
                console.log(count)          //function inside another function, main function is returning a function 
        
    }

    return getCount;      //returns count
}

let result = Counter1()
result()    
result() 
result() 
result() 
result() 
result()      
result() 
