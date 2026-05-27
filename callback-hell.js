// // function orderFood(Customer , callback) {
// //     console.log(`Order received from ${Customer}`);
// //     callback();

// // }

// // function deliverFood(){
// //     console.log("Food delivered");
// // }
// // orderFood("Monu", deliverFood);



// function orderFood(Customer , callback) {
//     console.log(`Order received from ${Customer}`);

//     setTimeout(() =>{
//         console.log("Cooking food...");

//         setTimeout(() =>{
//             console.log("Food is ready");

//             setTimeout(() =>{
//                 console.log("Food is served");
//                 callback();
//             }, 2000);
           
//         }, 2000);
//     },2000)


//     callback();

// }

// function deliverFood(){
//     console.log("Food delivered");
// }
// orderFood("Monu", deliverFood);


//# promise macanism
function orderFood(Customer) {
    return new Promise((resolve, reject) => {
        console.log(`Order received from ${Customer}`);

        setTimeout(() =>{
            console.log("Cooking food...");

            setTimeout(() =>{
                console.log("Food is ready");

                setTimeout(() =>{
                    console.log("Food is served");
                    resolve("Food delivered");
                    reject("Food not delivered");
                },2000);
            },2000);
        },2000);
    }, 2000);
}

async function deliverFood(){
    try{
        const result = await orderFood("Monu");
        console.log(result);
    }catch(error){
        console.log("error" + error);
    }
}

deliverFood();