/**
 *  Tmi jodi 100 tar kom kino tahole tomake per price hobe 100 taka
 * 
 *  Tmi jodi 100-200 tar moto kino tahole per price hobe 90 taka
 * 
 *  Tmi jodi 200 tar upore kino tahole tomar per price hobe 50 taka
 */


function discount (products){
    if(products <= 100){
        let total = products * 100;
        return total;
    }
    else if(products <= 200){
        let total = products * 90 ;
        return total ;
    }
    else{
        let total = products * 60 ;
        return total ;
    }
    

}
let amount = discount(210);
console.log(amount)










// function discount (products){
//     if(products <= 100){
//        const total = products * 100;
//        return total;
//     }
//     else if( products <= 200){
//         const total = products *90;
//         return total;

//     }
//     else{
//         const total = products *50;
//         return total;
//     }

// }

// let result = discount(202);
// console.log(result)