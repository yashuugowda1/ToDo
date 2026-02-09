let person={

    name:"yash",
    age:25,
    Config:function()
    {
        console.log("hello "+this.name+" your age is "+this.age);
    }
}

let person1={
    name:"prash",
    age:19,
    Config:function()
    {
        console log("hello "+this.name+" your age is "+this.age);
    }
}

function details(person,person1)
{
    if(person.age>person1.age)
    {
        console.log(person.age+" is older than "+person1.age);
}
}
details(person,person1);