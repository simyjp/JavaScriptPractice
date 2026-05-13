import { Employee } from "./Employee.js";

class Manager extends Employee{
    leave(){
        console.log("Manager is on leave")
    }

    work(){                 //polymorphism : using same function name as parent class
        console.log("Manager work")
    }
}

let mngr = new Manager()
mngr.leave()
mngr.work()    //this calls work method in child class as same method is available in both parent class and child class

let empl = new Employee()
empl.work()     //method in parent class