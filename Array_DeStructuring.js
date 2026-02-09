//let array=[1,2,3,4,5]
//let [a,b,,d]=array          // it has now skipped the "c" and prints only the values which are declared, this process is array Destructure
////let[a,...g]=array            // "..." is called as REST and it prints all the values after a
////console.log("a value is "+a,"and anything after A is rest "+g)
//console.log("A value is "+a,"b value is  "+b, "and C is skipped and prints D "+d)
//
let s = "Bengaluru is the IT Hub".split(' ')
//console.log(a)
let[a,...c]=s
console.log(a,c)
