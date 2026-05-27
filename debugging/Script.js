function print(){
    console.log("This is print function");
}
function add(a, b){
    console.log("this is add two number function");
    print();
    return a+b;
}

let result = add(12,32);

console.log(result);
console.log(++result);
console.log(++result);
console.log(++result);
console.log("index: ", ++result);
document.write("index: ", ++result);

document.getElementById("index").innerHTML = result;
