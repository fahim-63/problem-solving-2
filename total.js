// let objects = [
//     {name: "pant", price:1000},
//     {name: "shirt", price:1500},
//     {name: "shoes", price:500},
//     {name: "perfume", price:1000},
// ]

// function getSum (products){
//     let sum = 0;
//    for(let product of products){
//     sum =  sum + product.price;
    
//    }
//    return sum;


// }
// let total = getSum(objects);
// console.log(total)

let objects = [
    {name: "pant", price:1000},
    {name: "shirt", price:1500},
    {name: "shoes", price:500},
    {name: "perfume", price:1000},
]

function getTotal (products){
    let total = 0;
    for(let product of products){
      total = total + product.price;

    }
    return total;
}
let results = getTotal(objects);
console.log(results)