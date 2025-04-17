// try{
//     console.log(a);
// } catch{
//     console.log("Om pandey");
// }

// const sum = (a, b) => {
//     console.log(a+b);
// };

// console.log("hi there");
// setTimeout = (() => {
//     console.log("welcome to");
// }, 4000);

// console.log("Apna college");

// console.log("hi there");

// setTimeout(() => {
//     console.log("welcome to");
// }, 4000);

// console.log("Apna college");

// console.log("hi");
// setTimeout (()=>{
//     console.log("Om Pandey");
// }, 4000);
// console.log("how are you");

let id = setInterval( () => {
    console.log("Hello world");
},2000);

setTimeout(() => {
    clearInterval(id);
    console.log("Complete 10 sec");
}, 10000);