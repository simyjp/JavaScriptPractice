function Counter(){
    let count = 100
    function getCount(){  
        for (count=1;i<10;i++) 
            {
                count++
                console.log(count)}          //function inside another function, main function is returning a function 
        
    }

    return getCount;      //returns bag
}

let result = Counter()
result()         