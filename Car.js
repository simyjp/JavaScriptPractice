import { Vehicle } from "./Vehicle.js";

class Car extends Vehicle{  //inheriting parent/base/super class Vehicle    Kar is child or derived class
    musicOn(){
        console.log("music on")
    }

}

let c = new Car();
c.musicOn();
c.start();