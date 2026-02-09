function Demo(name,age,branch)   //this is a constructor,constructor should start with Capital letters\Uppercase
{
this.name=name;
this.age=age;
this.branch=branch;
this.js=function(){
console.log("hello")
}
//this.java=function()
//{
//console.log("TAKING METHOD INSIDE CONSTRUCTOR")
//}
}
let obj=new Demo("yash",22,"ai")
let obj1=new Demo("anas",23)

console.log(obj)
console.log(obj1)
obj.js()
//obj1.java()






