let friends = ['rahim', 'robin', 'rafi','ron','rasehd', 'fm'];
function smallestName (names){
    let smallest = names[0];
    for(let name of names){
        if(name.length < smallest.length){
            smallest = name;
        }
    }
    return smallest;
}
let result = smallestName(friends);
console.log(result)