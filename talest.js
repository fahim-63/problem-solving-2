/**
 * Note 100%: amra jokn array ar vitor theke kono kicu k khujbo amra tokn obossoi obossoi loop calabo aita amke mone rakhte hobe
 * 
 * Example : boro sonkha , choto sonkha, even number, odd number, average, sum  ai gula jodi ber korte hobe tahole obossoi amke loop kortei hobe must.
 * 
 * Biggest number of array .amra array theke sob ceye boro number ta akn khuje ber korbo
 */


// const heights=  [65,57,51,78,24,80,98,25];

// function getMax (numbers){
//     let max = numbers[0];
//     for(let num of numbers){
//         if(num > max){
//             max = num;
//         }
       
//     }
//     return max;

// }
// let maxHeight = getMax(heights);
// console.log(maxHeight)



// let  heights = [57,14,57,78,50,92];
//  function max (numbers){

//     let newOne = numbers[0];
//     for(let num of numbers){
//         if(num > newOne){
//             newOne = num;
//         }
//     }
//     return newOne;
//  }
//  let maxHeight =max(heights);
//  console.log(maxHeight)




// let height = [87,89,748,8,5,8999,4874,7845];

// function max (numbers){
//     let me = numbers[0];
//    for(let number of numbers){
//     if(number > me ){
//         me = number;

//     }
//    }
//    return me;

// }
// let output = max(height);
// console.log(output)


// let height = [54,87,458,54,845,87];

// function max (numbers){

//     let fahim = numbers[0];
//     for(let number of numbers){
//         if( number > fahim){
//             fahim = number

//         }
        
//     }
//     return fahim;

// }
// let maxHeight =  max(height);
// console.log(maxHeight)

let  weight = [45,63,98,29,45,51,54];
function herWeight (numbers){

    let small = numbers[0];
    for(let number of numbers){

        if(number < small){
            small = number;

        }
        

    }
    return small;

}
let output = herWeight(weight);
console.log("Smallest weight is that:" , output)