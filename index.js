function sayGreet(){
alert("Form submitted");
}

const btnRef = document.querySelector("#btn");
 
btnRef.addEventListener("click", sayGreet);

const btRef = document.querySelector("#bt")
btRef.addEventListener("click", sayGreet)



const usernames = ["saad","working", "nexskill"];
const namesRef = document.querySelector("#names");

usernames.map((un) =>{
    namesRef.innerHTML = namesRef.innerHTML + `
    <div>${un}</div>`;
    
});

setTimeout (() => {
    console.log("Time is over")
}, 2000);

setInterval (() => {
    console.log("I am waiting")
}, 5000);

console.log("start 1");

setTimeout (() => {
    console.log("Second")
}, 0);

console.log("Third");

const weatherPromise = new Promise((resolve, reject) => {
   setTimeout(() =>{
     resolve({
    data: [],
    message: "Food  delivered",
    })
   }, 5000);
});

console.log(weatherPromise);

weatherPromise.then((data) => {
    console.log("Then Running");
    console.log(data); 
})
.catch((error)=>{
    console.log("Catch Running");
    console.log(error);
})