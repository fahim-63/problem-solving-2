function waitingTime(array,serial){
    if(!Array.isArray(array) || typeof serial !=="number" ){
        return "Invalid Input"

    }
    let totalTime = 0;
    for(let i = 0; i<array.length ; i++){
       totalTime +=array[i]
    }
    // average ber korlam
    let averageTime =Math.round(totalTime / array.length) ;
    // koyjon ar kaj baki ace seta ber korlam
   let remainingPerson = serial - 1 - array.length;
//   jara baki ace tader average ber korla,
let remainingTime = 0;
if(remainingPerson>0){
    remainingTime = remainingPerson * averageTime;
}
console.log(remainingTime)
}
let result =waitingTime([3,10,5,7,12],10);
console.log(result)