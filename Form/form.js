const form = document.querySelector("form")
const input = document.querySelectorAll("ip")
form.style.backgroundColor = "lightblue";
form.style.margin = "13rem"
form.style.width = "200px";
form.style.height ="250px"

const contenner = document.getElementById("contenner")
contenner.style.padding = "13px";

const btn = document.getElementById("btn")


btn.addEventListener("submit", (e) =>{
    console.log(input.value);
    e.preventDefault();
    alert("Register Successfully Summited....")
})

btn.addEventListener("mouseenter", () =>{
    btn.style.background = "green";
})

btn.addEventListener("mouseleave", ()=>{
    btn.style.background = "white"
})

