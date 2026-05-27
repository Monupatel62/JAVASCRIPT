// console.log("Start");
// const obj = new promise((resolve, reject) =>{
//     console.log("Promise <pending>");
//     setTimeout(( )=> {
//         const pin = 100;
//         if(pin == 100){
//             resolve("Promise <resolved>");

//         }else{
//             reject("Promise <rejected>");

//         }
        
//     },4000)
    
// })
//         obj.then(result =>console.log(result))
//         .catch(error => console.log(error));

//             console.log("End");


console.log("start");

const obj = new Promise((resolve, reject) =>{
    console.log("Promise <pending>");
    fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) =>{
        if(!response.ok){
            throw new Error("Network response was not ok");

        }
        return response.json();
        
    })
    .then((data) =>{
        resolve(data);
    })
    .catch((error) =>{
        reject(error);
    })

});

obj.then((result) => console.log(result))
.catch((error) => console.log(error));

console.log("End");