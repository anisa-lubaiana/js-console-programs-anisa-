console.log("Calculate Grocery Bill");
function calculateGroceryBill(items) {
    let total = 0;
    for (let item of items) {
        total += item.price * item.quantity;
    }
    return total;   
}
// Example usage:
let groceryItems = [
    { name: 'Apples', price: 2, quantity: 3 },
    { name: 'Bread', price: 1.5, quantity: 2 },     
    { name: 'Milk', price: 3, quantity: 1 }
];
let totalBill = calculateGroceryBill(groceryItems);
console.log(`The total grocery bill is: $${totalBill.toFixed(2)}`); 