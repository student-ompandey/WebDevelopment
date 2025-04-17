// let arr = [1, 2, 3, 4, 5];
// arr.forEach((el) => {
//     console.log(el);
// });


// let students = [
//     {
//         name: "Om",
//         marks: "90",
//     }, 
//     {
//         name:"Aman",
//         marks:"88",
//     },
//     {
//         name : "satyam",
//         marks : "99",
//     },
// ];

// let gpa = students.map((el) => {
//     return el.marks/10;
// });


// let num = [1, 2, 3, 4, 5, 6, 7, 8];

// let ans = num.filter((el) => {
//     return el%2==0; // even = true and odd = false 
// })

// let nums = [1, 2, 3, 4];
// let finVal = nums.reduce((res, el) => res+el);
// console.log(finVal);


// let num = [1, 3, 5, ,76 ,7, 4, 3];
// let res = num.reduce((res, el) => {
//     if(el<res){
//         return res;
//     } else {
//         return el;
//     }
// });

//     console.log(res);


// let num = [10, 20, 30, 40, 50];

// let res = num.every((el) => el%10==0);
// console.log(res);



function getMin(num){
    let res = num.reduce((res, el) => {
        if(res < el) {
            return res;
    
        } else {
            return el;
        }
    });
    return res;
}


let num = [10, 20, 30, 40, 50];
console.log(getMin(num));