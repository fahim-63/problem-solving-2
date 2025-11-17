/**
 * Note:amra jodi array votorer kono object k kon ta boro konta choto dekhte cai ba ber korte cai tahole amder oi paramiter ar sathe tar price ta compeare korte hobe.aita amake mathay rakhte hobe
 */


let mobiles = [

    {name:'samsung', price : 130000, camera:'360mp', color:'black1'},
    {name:'samsung1', price : 140000, camera:'350mp', color:'black2'},
    {name:'samsung2', price : 150000, camera:'340mp', color:'black3'},
    {name:'samsung3', price : 120000, camera:'330mp', color:'black4'},
    {name:'samsung6', price : 10000, camera:'330mp', color:'black4'},
    {name:'samsung5', price : 90000, camera:'330mp', color:'black4'},
]


function getMin (numbers){
    let newOne = mobiles[0];
    for(let number of numbers){
       if(number.price < newOne.price){
        newOne = number

       }
    }
    return newOne;

}

let output =getMin(mobiles);
console.log(output)