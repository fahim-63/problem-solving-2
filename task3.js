function objects (laptop,tablet,mobile){
let laptopPrice = 35000;
let tabletPrice = 15500;
let mobilePrice = 20000;


let laptopTotal = laptop * laptopPrice;
let tabletTotal = tablet * tabletPrice;
let mobileTotal = mobile * mobilePrice;


let total = laptopTotal + tabletTotal + mobileTotal;

return total;
}
let output = objects(2,2,2);
console.log(output)