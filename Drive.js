//Abstraction : showing only essential features and hiding internal implementation

class Drive{
    start(){
        this.#engineStart();    //private method
        console.log("Drive started")
    }

    #engineStart(){
        console.log("Engine started")
    }
}

let d = new Drive();
d.start();
//d.#enginestart()    //private method cannot be accessed outside class