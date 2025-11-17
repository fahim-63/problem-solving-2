function calculateTax(income,spend){
    if(typeof income!== "number" || income<0 || 
    typeof spend !== "number"|| spend<0){
        return "Invalid Input"
    }
    let remaining = income - spend;
    console.log(remaining)
    let tax = remaining * 0.2;
    return tax;
}
let result = calculateTax(15000,3000);
console.log(result);