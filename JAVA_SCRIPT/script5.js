// let student = {
//     name: "om",
//     age: 17,
//     marks:91.2
// };


// const post = {
//     username: "@ompandey",
//     like: 24,
//     reports: 5,
//     tags: ["apnacollege", "@delta"],
//     content: "this is my first post" 
// };

// const Info = {
//     om:{
//         grade: "A+",
//         city: "Delhi"
//     },
//     satyam:{
//          grade: "A+",
//         city: "Delhi"
//     },
//     aman:{
//          grade: "A+",
//         city: "Delhi"
//     }
// };


//GUESSING GAME 
const num = prompt("Enter the max number");
const random = Math.floor(Math.random()*num) + 1;

let guess = prompt("Guess the number");

while(true){
    if(guess=="quit"){
        console.log("User quite");
        break;
    }

    if(guess == random){
        console.log("You are right! Congrates!! random number was", random);
        break;
    } else if(guess < random){
        guess = prompt("Hint : Your number was too small , please try again");
    } else {
        guess = prompt("Hint : your guess was too large, please try again");
    }
}
