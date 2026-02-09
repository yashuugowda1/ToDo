// let person={

// age :22,
// gender: "male",
// name:
// {
// first_name:"prash",
// last_name:"kumar"
// }
// }

// //console.log(person.name.last_name)

// //console.log(person.name)
// //console.log(person.age)
// //console.log(person.gender)
// //console.log(`Name is ${person.name.first_name}\n Age is ${person.age}\n Gender is ${person.gender}`)

// delete person.age;
// console.log(person);

let person={
    name:"yash",
    age:23,
    branch:"AIML",

    demo:function(){
        console.log(person.name)
    
    }
}
let person1={
    name:"prash",
    age:22,
    branch:"cse",

    demo:function(){
        console.log(this.name)     
    
    }
}
console.log(person)
console.log(person1)
person.demo();
person1.demo();