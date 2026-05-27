//// Conditional Statement

// 1. if - else statement

// let age = 12;
// if (age >= 18){
//     console.log("You are an eligible for voting");
// }else{
//     console.log("You are not eligible for voting");
// }

// 3. if - else if - else statement

// let marks = 85; 
// if (marks >= 90){
//     console.log("Grade A");
// }else if (marks >= 80){
//     console.log("Grade B");
// }else if (marks >= 70){
//     console.log("Grade C");
// }else if (marks >= 60){
//     console.log("Grade D");
// }else{
//     console.log("Fail");
// }

// 4. Switch case statement

// let day = 3;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
//         break;
// }

// // 5. Ternary operator
// let age = 18;
// let result = age >= 18 ? "Adult" : "Minor";
// console.log(result);
// console.log(age >= 18 ? "Adult" : "Minor");

// 6. Looping statements
// for (let i =1; i<=10; ++i){
//     console.log(i);
// }

// 7. While loop
// let i= 1;
// while (i<=5){
//     console.log(i);
//     i++;
// }

// // 8. Do while loop
// let  start = 1;
// do{
//     console.log(start);
//     start++;
    
// }while(start<=5){
//     console.log("Do while loop");
// }

// jumping Statement
// 1. break statement
// for (let i=1 ; i<5; i++){
// if(i ===5){
//     break;
// }   
//     console.log(i);
// }

// for (let i=1 ; i<10; i++){
// if(i ==5){
//     continue
// }   
//     console.log(i);
// }

// return statement
function CheckNum(num){
    if (num>0){
        return "positive number";

    }
    return "equal to zero or negative number";
}

const result = CheckNum(5);

console.log(result);
