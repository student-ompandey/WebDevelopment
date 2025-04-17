// function hello(){
//     console.log("Hello");
// }

// function rollDice(){
//     let random = Math.floor(Math.random() * 6) + 1;
//     console.log(random);

// }

// rollDice();
// rollDice();
// rollDice();

// function info(name , age){
//     console.log(`My name is ${name} and age is ${age}`);
// }

// info("Om", 16);

// function avg(a, b, c){
//     let Avg = (a+b+c)/3;
//     console.log(Avg);
// }

// avg(5, 5, 5);

//table function 
// function table(n){
//     for(let i=1;i<=10;i++){
//         console.log(n*i);
//     }
// }


// function sum(a, b){
//     return a+b;
// }

// console.log(sum(sum(2, 3), 4));


// 1ton sum functon 

// function sum(n){
//     let sum = 0;
//     for(let i=1;i<=n;i++){
//          sum+=i;
//     }
//     return sum;
// }

// let name = ['Om', "Kumar", "Pandey"];

// function concate(name){
//     let result = "";
//     for(let i=0;i<name.length;i++){
//         result+=name[i];
//     }
//     return result;
// }

// console.log(concate(name));


// let sum = 46; // global scope 
// function add(a, b){
//     sum = a+b;  // function scope 
//     return sum;
// }

// let greet = "hello";  //Global scope
// function changeGreet(){ // function scope 
//     let greet = "namaste";
//     console.log(greet);
//     function innerGreet(){
//         console.log(greet); // lexico scope 
//     }

//     innerGreet();    
// }

// console.log(greet);
// changeGreet();


// HEIGHER ORDER FUNCTION 
// function multipleGreet(func, n){
//     for(let i=1;i<=n;i++){
//        func();
//     }
// }
// let greet = function(){
//     console.log("Hello");
// }

// multipleGreet(greet, 3);

// FUNCTION FACTORY 
// function cheackEvenOdd(request){
//     if(request=="odd"){
//         return function(n){
//             console.log(!(n%2==0));
//         }
//     } else if(request=="even"){
//         return function(n){
//             console.log(n%2==0);
//         }
//     } else {
//         console.log("Request are wrong");
//     }
// }

// let request = "odd";

//CALCULATOR

// const calculator = {
//      num :  55,
//     add: function (a, b){
//         return a+b;
//     },

//     sub: function(a, b){
//         return a-b;
//     },

//     mul: function(a, b){
//         return a*b;
//     }
// };