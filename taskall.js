// function addTwoNumber (num1,num2){
//    let sum = num1+num2;
//    let divide = sum * 2;
//    return divide;
// }
// let results = addTwoNumber(28,32);
// console.log(results)

// function fish (spicy,fish,vegetable){
//      let total = spicy + fish + vegetable;

//      let subtract =500-total;
//      return subtract;
// }
// let results= fish(100,200,50);
// console.log(results)



// function find (names){
//     let result = [];
//     for(let name of names){
//         if(name.startsWith('Hena')){
//             result.push(name);
//         }
//     }
//     return result;
// }
// let friends = ['rashida','jorina','jamela','Hena','moni','Habiba'];
// console.log(find(friends))

function find (names){
    let newOne =[];
   for(let name of names){
   if(name.includes('hena')){
    newOne.push(name)
   }
   }
   return newOne;
}
let result =find(['rasel','rahim','jorina','joynul','hena']);
console.log(result)