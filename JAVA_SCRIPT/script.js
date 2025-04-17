console.log("Om Pandey");
console.log("Apna College");

// let a = 120;
// let b = 4;
// let sum = a+ b;
// console.log("sum of ",a, "and ",b, "is :" ,sum);

// let pencilPrize = 10;
// let copyPrize = 20;
// let output = `The total prize ${pencilPrize+copyPrize} Rupees.`;
// console.log(output);

// let age = 13;
// if(age>=18){
//     console.log("You can vote");
// } else {
//     console.log("You cannot vote");
// }

//trafic light system 
// let color = "red";
// if(color==="red"){
//     console.log("stop! you cannot go");
// } else if (color==="yellow"){
//     console.log("slow down! light color is yellow")
// } else if(color==="green"){
//     console.log("go! light color is green");
// } else {
//     console.log("Traffic signal is bad")
//}

//alert("Something is wrong!");
// let firstName = prompt("Please enter first name");
// let lastName = prompt("Please enter last name");
// console.log("welcome", firstName,lastName, "!");


// PRACTICE QUESTION JS PART-2

// QUESTION- 1
// let num = 10;
// if(num%10==0){
//     console.log("good");
// } else {
//     console.log("bad");
// }


//QUESTION - 2 
//  let name = prompt("Enter the name");
//  let age = prompt("Enter the age");
// let msg =  name + " is " + age +" year old";
// alert(msg);


// question-3
// let quater = 1;
// switch(quater){
//     case 1: console.log("january, feb, march, apr");
//     break;
//     case 2: console.log("may, june, july");
//     break;
//     case 3: console.log("aug, set, oct");
//     break;
//     case 4: console.log("nov, dec");
//     break;
//     default: console.log("not a quaqter");
// }

//QUESTION - 4
// let str = "apna college";
// if((str[0]==='A' || str[0]==='a') && str.length>5){
//     console.log("golden str")
// } else {
//     console.log("Not a golden str");
// }

// QUESTION NUMBER- 5
// let a = 3, b = 4, c = 5;
// if(a>b){
//     if(a>c){
//         console.log(a,"is greater");
//     } else {
//         console.log(c, "is greater");
//     }
// } else {
//     if(b>c){
//         console.log(b, " is greater");
//     } else {
//         console.log(c, " is greatre");
//     }
// }

// QUESTION NUMBER - 6
// let num1 = 34;
// let num2 = 44;
// if((num1%10)==(num2%10)){
//     console.log("here the same the last digit of num1 and num2 which is ",num1%10);
// } else {
//     console.log("not same the last digit");
// }


// let msg = "hello";
// console.log(msg.slice(0, 4));


// let fruit = "mango";

// let name = ["om", "aman", "satyam"];


//JAVA-SCRIPT PART 4 PRACTICE QUESTION 

//QUESTION NUMBER 1 
// let arr = [3, 4, 5, 6 ,7];
// console.log(arr.slice(0, arr.length-1));

//QUESTION NUMBER 2
// let arr = [3, 4, 5, 6 ,7];
// let n = 4;
// let ans = arr.slice(-n);
// console.log(ans);

//question number - 3
// let str = prompt("Enter the string");
// if(str.length!=0){
//     console.log("String is not empty");
// } else {
//     console.log("string is empty");
// }

//QUESTION NUMBER - 4
// let str = "OmpaNdeY";
// let idx = 3;
// if(str[idx] == str[idx].toLowerCase()){
//     console.log("character is small");
// } else {
//     console.log("character is not small");
// }

// QUESTION NUMBER -5

// let str = prompt("Enter the string");
// console.log(`original string ${str}`);
// console.log(`the string without space ${str.trim()}`);

// QUESTION NUMBER - 6

// let arr = ["aman", 'a', 23, 64, 99, -6];
// let item = 'a';
// if(arr.indexOf(item) != -1){
//     console.log("item are exits");
// } else {
//     console.log("item are not exits");
// }


// for(let i=1;i<=5;i++){
//     console.log(i);
// }


// let fruit = ["banana", "apple", "orange", "mango"];
// for(let i=0;i<fruit.length;i++){
//     console.log(i, fruit[i]);
// }


// let heroes = [["om", "aman", "satyam"], ["satnam", "subhangi", "sudha"]];

// for(let i=0;i<heroes.length;i++){
//     console.log(i, heroes[i]);
//     for(let j=0;j<heroes[i].length;j++){
//         console.log(`j=${j} ${heroes[i][j]}`);
//     }
// }


// FOR OF LOOP; 

//  let name = ["aman", "om", "satyam"];

//  for(nam of name){
//     console.log(nam);
//  }