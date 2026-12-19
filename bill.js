// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const eachOnePay = (bill - leftover) / friends;

// მეგობრების რაოდენობის ლუწ კენტობა
if (friends % 2 === 0) {
    console.log("მეგობრების რაოდენობა ლუწია");
} else {
    console.log('მეგობრების რაოდენობა კენტია');
}

// ორი პირობის && შედარება
if (wallet >= 21 && bill >= 0) {
    console.log("სწორია");
} else {
    console.log("არასწორია");
}
// Number("ten") დაბეჭდვა
console.log(Number("ten"));  
// ეს დაბეჭდავს nan