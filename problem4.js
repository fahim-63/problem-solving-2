// let names = ['fahim','farhan','tanvir','rafi','yasfi','dana','faima'];
// function find(){
//     for(let name of names){
//         console.log(name)
//     }
// }
// let result = find(names);
// console.log(result)



let relative = [
    {name:"fahim",   place:"dhaka" ,  member:2},
    {name:"farhan",  place:"dhaka" ,  member:12},
    {name:"farhan",  place:"dhaka" ,  member:12},
    {name:"tanvir",  place:"dhaka" ,  member:5},
    {name:"rafi",    place:"dhaka" ,  member:4},
    {name:"yasfi",   place:"dhaka" ,  member:7},
    {name:"yasfi",   place:"dhaka" ,  member:7},
    {name:"dana",    place:"dhaka" ,  member:9}
 ]
function removeDuplicate(mainList){
   let newOne = [];
 for(let relative of mainList){
     let isUnique =true;
     for(let newRelative of newOne){
      if(relative.name===newRelative.name && relative.member === newRelative.member){
       isUnique = false;
       break;
      }
     }
     if(isUnique){
      newOne.push(relative)
     }
    }
 return newOne ;
}
let result =removeDuplicate(relative);
console.log(result)


 