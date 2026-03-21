function calculateTotalCost(price, quantity, taxRate, discount) {
    //check for null or undefined
    if (price == null || quantity == null || taxRate == null) {
        return "Invalid input."
    }
    //check required values are numbers and not NaN
    if (
        (typeof price !== 'number' || Number.isNaN(price)) ||
        (typeof quantity !== 'number' || Number.isNaN(quantity)) ||
        (typeof taxRate !== 'number' || Number.isNaN(taxRate))) {
        return 'Invalid input.';
    }
    //check discount only if it provided
    if (discount != null) {
        if( typeof discount !== 'number' || Number.isNaN(discount)) {
            return 'Invalid input.';
        }
        let totalcost = ((price * quantity) - discount) * (1 + taxRate);
        return totalcost;
    } 
    let totalcost = (price * quantity) * (1 + taxRate);
    return totalcost;
}


let totalCostOfTheItem = calculateTotalCost(50, 5, 0.10, 10);
console.log(totalCostOfTheItem);