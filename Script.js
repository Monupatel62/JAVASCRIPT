const hd = document.querySelector("#h1")
hd.classList.add("red-text");

const paragraph = document.createElement("p");

paragraph.textContent = "This is a new paragraph.";

document.body.appendChild(paragraph);


const div = document.getElementById("div")

div.style.backgroundColor = "yellow";

const butn = document.getElementById("btn");
butn.addEventListener("click", () =>{
    alert("Button Clicked!");
})
    butn.addEventListener("mouseenter", () =>{
        butn.style.backgroundColor = "red";
        butn.style.color = "white";
    })
    butn.addEventListener("mouseleave", () =>{
        butn.style.backgroundColor = "white";
        butn.style.color = "black";

    
})