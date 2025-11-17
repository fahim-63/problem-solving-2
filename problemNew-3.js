function cheekDigitsInName(name){
    if(typeof name !== 'string'){
      return "Invalid Input"
    }
    let digit = false;
    for(let i = 0; i < name.length ; i++){
        let char = name[i];
       if(!isNaN(char) && char !== ' '){
         digit = true;
         break;
       }
    }
    return digit;
}
let result =cheekDigitsInName("Bangladesh");
console.log(result)   


// function cheekDigitsInName(name){
//     if(typeof name !== "string"){
//         return "Invalid Input"
//     }
//     let allDigit = false;
//     for(let i=0; i<name.length ; i++){
//         let char=name[i];
//         if(!isNaN(char) && char !== ""){
//             allDigit = true;
//             break;
//         }
//     }
//     return allDigit;
// }
// let result =cheekDigitsInName("farhan");
// console.log(result)


// isNaN mane hocce number na |  jodi number na hoy tahole na hoy tahole true dekhabe r jodi number hoy tahole false dekhabe