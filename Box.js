function Box(){
    let product = "Bag"
    function getProduct(){              //function inside another function, main function is returning a function 
        console.log(product)
    }

    return getProduct;      //returns bag
}

let myBox = Box()
myBox()                 //function is being returned, so variable called as function

//clousure - remembers its data even after its parent functin has finished execution