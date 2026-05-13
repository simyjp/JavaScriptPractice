class Studnt{

    constructor(name,age)
    {
        this.name = name
        this.age = age
        console.log(name);
        console.log(age)
    }

    showDetails(){
         console.log("Student name is : " +this.name)
         console.log("Student age is : " +this.age)
    }
}

let s1 = new Studnt("aa",22)
s1.showDetails()

let s2 = new Studnt("bb",21)
s2.showDetails()