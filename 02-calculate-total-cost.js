function calculateTotalCost(price, quantity, taxRate) {

    if (price === "" || quantity === "" || taxRate === "") {
        return 'invalid input';
    } else if (!(typeof price === 'number')
        || !(typeof quantity === 'number')
        || !(typeof taxRate === 'number')) {
        return 'Invalid input. Passed value not a number'
    } else {
        let totalcost = (price * quantity) * (1 + taxRate);
        return totalcost;
    }

}
let totalCostOfTheItem = calculateTotalCost(50, 5, 0.10);
console.log(totalCostOfTheItem);