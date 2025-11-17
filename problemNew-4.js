
function calculateFinalScore(input){
    if(typeof input !== "object"){
       return "Invalid Object"
    }
    let finalScore = input.testScore + input.schoolGrade;
    if(input.isFFamily === true){
        finalScore += 20;
    }
    if(finalScore >= 80){
        return true;
    }
    else{
        return false;
    }
}
let result = calculateFinalScore(
   
    {name:"Rajib",
     testScore:45,
     schoolGrade:25,
     isFFamily :true
    }
    );
console.log(result)


//  function calculateFinalScore (input){
//  let finalScore = input.testScore + input.schoolGrade ;
//   if(input.isFFamily === true){
//     finalScore = finalScore + 20;
//   }
//   if(finalScore >= 80){
//     return true;
//   }
//   else{
//     false;
//   }
// } 
// let result =calculateFinalScore({
//     name:"Rajib",
//     testScore:45,
//     schoolGrade:25,
//     isFFamily :false
// });
// console.log(result)

