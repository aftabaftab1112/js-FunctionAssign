console.log("Hello JavaScript Function Assignment");

// Soluation # 1
function addNumbers(a, b) {
  return a + b;
}
const resultAdd = addNumbers(500, 50);
console.log("Soluation # 1: " + resultAdd); 

// Soluation # 2
function subtractNumbers(a, b) {
  return a - b;
}
const resultSub = subtractNumbers(500, 50);
console.log("Soluation # 2: " + resultSub); 

// Soluation # 3
function multiplyNumbers(a, b) {
    return a * b;
}
const resultMultiply = multiplyNumbers(5, 5);
console.log("Soluation # 3: " + resultMultiply);

// Soluation # 4
function divideNumbers(a, b) {
    return a / b;
}
const resultDivide = divideNumbers(500, 50)
console.log("Soluation # 4: " + resultDivide);

// Soluation # 5
function getReminder(a, b) {
    return a % b;
}
const resultGetReminder = getReminder(101, 9);
console.log("Soluation # 5: " + resultGetReminder);

// // Soluation # 6
function checkPositive (number) {
    if (number > 0){
        return "Positive";
    }else {
        return "Not Positive"
    }
}
console.log("Soluation # 6: " + checkPositive(-5));
console.log("Soluation # 6.1: " + checkPositive(5));

// // Soluation # 7
function checkNegative(number) {
    if (number < 0) {
        return "Negative"
    }else {
        return "Not Negative"
    }
}
console.log("Soluation # 7: " + checkNegative(-5));
console.log("Soluation # 7.1: " + checkNegative(5));

// // Soluation # 8
// function evenNumbers(number){
//     if (nummber > 1% ) {
//         return "Even"
//     }else {
//         return "Odd"
//     }
// }
// console.log("Soluation # 8: " + evenNumbers);

// // Soluation # 9
function equalNumber(a, b) {
    if (a == b) {
        return "Equal"
    }else {
        return "Not Equal"
    }
}
console.log("Soluation # 9: " + equalNumber(5, 5));
console.log("Soluation # 9.1: " + equalNumber(5, 10));

// // Soluation # 10
function greaterNumber (a, b) {
    if (a > b){
        return "Greater"
    }else {
        return "Smaller"
    }
}
console.log("Soluation # 10: " + greaterNumber(5, 3));
console.log("Soluation # 10.1: " + greaterNumber(5, 30));

// // Soluation # 11
// let x = "Irfan"
// let y = "Ali"
// function fullName (x, y){
//     return (x + y)
// }
// // const resultFullName = fullName(Irfan, Ali);
// console.log("Soluation # 11: " + fullName);

// // Soluation # 12
function getGrade(number) {
    if (number >= 40 && number <= 100){
        return "Pass";
    }else {
        return "Fail"
    }
}
console.log("Soluation # 12: " + getGrade);
// // Soluation # 13
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 14
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 15
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 16
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 17
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 18
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 19
// console.log("Soluation # 1: " + resultSub);
// // Soluation # 20
// console.log("Soluation # 20: " + resultSub);

