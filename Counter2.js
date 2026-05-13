function Counter2(){
    let count = 100
    function getCount(){  
                count++
                console.log(count)}          //function inside another function, main function is returning a function 
        
    

    return getCount;      //returns bag
}

let result = Counter2()
for(let i=1;i<10;i++)
    result()         