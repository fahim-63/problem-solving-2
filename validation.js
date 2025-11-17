// function multiply (num1,num2){
//    if(typeof num1 !== 'number' || typeof num2 !== 'number'){
//     return "String is not aloud"
//    }

//    else{
//     let multi = num1 * num2 ;
//    return multi;
//    }
// }
// let output = multiply(5,8);
// console.log(output)


function validation (num1,num2){
    if(typeof num1 !== 'number' || typeof num2 !== "number"){
        return "string is not aloud"
    }
    let multi = num1 * num2 ;
    return multi;
}
let result =validation(8,'6');
console.log(result)