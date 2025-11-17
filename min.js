let prices = [300,200,540,487,205,1000,587];

function getMin (numbers){
    let newOne = numbers[0];
   for(let number of numbers){

    if(number < newOne){
       newOne = number;
    }


   
   }
   return newOne;
}
let output =getMin(prices);
console.log(output)