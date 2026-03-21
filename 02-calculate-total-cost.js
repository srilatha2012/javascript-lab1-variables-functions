function calculateTotalCost(price, quantity, taxRate) {
    //check for null or undefined
    if (price == null || quantity == null || taxRate == null) {
        return "Invalid input."
    }
    //check all values numbers not NaN
    if (
        (typeof price !== 'number' || Number.isNaN(price)) ||
        (typeof quantity !== 'number' || Number.isNaN(quantity)) ||
        (typeof taxRate !== 'number' || Number.isNaN(taxRate))) {
        return 'Invalid input.';
    }

    let totalcost = (price * quantity) * (1 + taxRate);
    return totalcost;
}
let totalCostOfTheItem = calculateTotalCost(50, 5, 0.10);
console.log(totalCostOfTheItem);