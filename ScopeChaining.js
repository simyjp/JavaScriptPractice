let a = 2

function outerFunction(){
    let b =3;
    let a = 5
    function innerFunction(){
        let c=7
        let b = 12
        console.log(a)      //access global variable
        console.log(b)      //access local variable of outer function
         console.log(c)    //access local variable of inner function
    }

    innerFunction()
}

outerFunction()
