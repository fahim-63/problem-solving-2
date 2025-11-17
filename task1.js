let prices = [167,190,120,165,137,68];

function min (numbers){
    let newOne =numbers[0];
 for(let number of numbers){
    if(newOne > number){
        newOne = number;
    }
 }
 return newOne;
}
let output = min(prices);
console.log(output)