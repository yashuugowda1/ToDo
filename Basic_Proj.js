let product=[
{id:1, name:"coke", price:30},
{id:2, name:"chips", price:20},
{id:3, name:"cookies", price:90}

]

sum=0;
for(let i=0;i<product.length;i++)
{
sum=sum+product[i].price;
}
console.log("sum of all : "+ sum)




