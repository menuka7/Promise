// dry-principle= do not repeat yourself

// class= used to create object

class User{
    constructor(name,age,phone){
        this.userName=name
        this.userAge=age
        this.userPhone=phone
    }
    walk=()=>{
        console.log("walk")
    }

    printInfo=()=>{
        console.log(this.userName)
        console.log(this.userAge)
        console.log(this.userPhone)
    }
}
const u1=new User("Ram",24,9810204845)
const u2=new User("Menuka",25,9835495284)
console.log(u1)
console.log(u2)
u1.printInfo()
u2.printInfo()

// object= is the collection of property and behaviour
// this is used to indicate object
// in above code walk and printInfo are behavior
// if there is duplication in class then inheritance is used where parent and child class are created. parents and child are linked using extends and super in child class