let array=[1,2,3,4,5,6,7,8,9,10]
let demo1=function(a)

// {
// return a%2!=0;   //  logic for odd 
// }  

{
return a%2==0;   // logic for even
}

array.filter(demo1)
.forEach(a=>console.log(a))