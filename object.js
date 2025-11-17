// let object = {
//     name: 'fahim farhan tanvir',
//     age: 21,
//     friends: ['rony', 'mony', 'tony', ' pony'
//     ], 
//     fatherName:'rafizul haque'

// }
// let key = Object.values(object)
// console.log(key)

// let friends = ['fahim','farhan','tanvir', 'rafi','yasfi','mafi'];

//  for(let i = 0; i <+ friends.length ; i++){
//   console.log(friends[i])
//  }

// let a = 50;
// while(a >= 1){
//     console.log(a);
//     a--;

// }


// for(let i = 1; i <= 50 ; i++){
// if( i % 3 === 0 && i % 5 === 0){
// console.log(i)
// }
// }



// function addNew(num1,num2){
//     // console.log(arguments)
//    let sum = num1+num2;
//    return sum; 
// }

// let results = addNew(525,85);
// console.log(results);
// // console.log(addNew.length)


// function friends (numbers){
//  for(let number of numbers){
//    if(number % 2 === 0){
//     return 'ami aci ami nai'

//    }
//    else{
//     return 'ami vlo na tmi valo'
//    }
//  }
//  return number;
// }
// let results = friends([129,5481,5485,5483,45]);
// console.log(results)


function fahim (numbers){
   for(let number of numbers){
     if( number % 3 === 0 && number % 5 === 0){
        return true;
     }
     else{
        return false;
     }
   } 
}
let output=fahim([15,58,54,29]);
console.log(output)