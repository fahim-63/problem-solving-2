let patroName = {
    name:"Fahim",
    age:21,
    district:'dhaka',
    fatherName:"rafizul"
}
let patriName ={
    name:'queen',
    age :18,
    district:"Dhaka",
    fathersName:'mohammod'
}

function biye (patroName,patriName){
    if(patroName.district.toLowerCase() === patriName.district.toLowerCase()){
        console.log("Proposal done,I am agree to marred you dear husband!!!")
    }
    else{
        console.log("No,I don't like you,so i am not interested to marred you my dear brother!!!!!!!!")
    }
}
let result=biye(patroName,patriName);
console.log(result)