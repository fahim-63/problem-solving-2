// function sendNotification (email){
//     if(!email.includes("@")){
//      return "Invalid Email" ;
//     }
//     let slittedEmail= email.split("@");
//     let userName = slittedEmail[0];
//     let domainName = slittedEmail[1];
//     let newString = userName + " sent you an email from " + domainName;
//     return newString;
// }
// let result = sendNotification("tanvir@gmail.com");
// console.log(result)



function sendNotification(email){
    if(!email.includes("@")){
        return "Invalid Email"
    }
    let splitName = email.split("@");
    let userName = splitName[0];
    let domainName =splitName[1];
    let newSplit =userName + " sent you an email from " + domainName;
    return newSplit ;
}
let result = sendNotification('fahim@gmail.com');
console.log(result)