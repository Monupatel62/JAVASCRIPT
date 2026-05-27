// async function getData(){

// try{
//    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
// // waits for fetch -> gets response object -> response.json() -> gets data

// // console.log(response);
// //logs raw response object

// const data = await response.json();
// //waits for JSON parsing -> gets data object
// console.log(data);
// // logs final json data 

// }catch(error){

//     console.log("Error : ", error.message);

// }finally{
//     console.log("This is a finally block");
// }
// }

// getData();



fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(response =>{
    console.log(response);
    return response.json();
})
.then(data => console.log(data))
.catch(error =>{
    console.log("Error : ", error.message);
})
