// default function
// function fun(){
//     console.log("This is a function");
// }

// Prameterized function
// function fun(name){
//     console.log("Hello " + name);
//     return "Hello " + name;

// }
// const result = fun("Monu");
// console.log(result);

//Arrow function
// const result = (name) => {
//     return "Hello " + name;
// }
// console.log(result("Monu"));

// function with default parameter
// function fun(name = "monu"){
//     return "Hello " + name;
// }
// console.log(fun("Monu"));

// anonymous function
// const result = function(name){
//     return "Hello " + name;
// }
// console.log(result("Monu"));
 
// callback function
// function user(name, callback){
//     console.log(name);
//     callback();
// }
// user("monu", ()=>console.log("This is a callback function"));

//const users = ["monu", "sonu", "tony"];

// forEach() method is used to iterate over an array and execute a provided function once for each array element.
//users.forEach(user=>console.log(user))

//Map() method is used to create a new array populated with the results of calling a provided function on every element in the calling array.
//const upperCaseUserValues = users.map(user => user.toUpperCase());
//console.log(upperCaseUserValues);

//const FilteredValues = users.filter(user => user === "monu");
//console.log(FilteredValues);

// 

const user = [{
    id:2,
    name: "Hriteek",
    age:21,
    email: "hrit@gmail.com"
},
{
    id : 3,
    name: "Raushan",
    age: 22,
    email: "raushan@gmail.com"
},
{
    id : 4,
    name: "Kumar",
    age: 24,
    email: "kumar@gmail.com"
}
]
//forEach() method is used to iterate over an array and execute a provided function once for each array element.
//user.forEach(user=>console.log(user));

//? map() method is used to create a new array populated with the results of calling a provided function on every element in the calling array.
// const uppercaseUserValues = user.map(user => user.name.toUpperCase());
// console.log(uppercaseUserValues);

//? filter() method is used to create a new array with all elements that pass the test implemented by the provided function.
const filteredVlause = user.filter(user => user.age > 21);
console.log(filteredVlause);




