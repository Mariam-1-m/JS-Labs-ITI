//Task 1

console.log(typeof "42");   //string
console.log(typeof 42);     //number
console.log(typeof null);   //object
console.log(typeof undefined); //undefined
console.log(typeof []);     //object
console.log("7" + 3);       //73
console.log("7" - 3);       //4
console.log("7" * "3");     //73
console.log(true + 1);      //2
console.log(10 / "2");      //5
console.log("hello" * 2);   // NaN
console.log(5 == "5");      //true
console.log(5 === "5");     //false

///////////////////////////////////////////////
//Task 2
const firstName="mariam";
const lastName="Abdelrahman";
let Age=23;
let isStudent=false;
let city='Obour'
console.log(`My name is ${firstName} ${lastName}, I'm ${Age} years old, I live in ${city}, and student status: ${isStudent}.`);

///////////////////////////////////////////////
//Task 3
const raw = "   javaSCRIPT is AWESOME   ";
console.log(raw.trim().toLowerCase());
console.log(raw.trim().toUpperCase());
console.log(raw.trim().length);
console.log(raw.trim().includes("is"));
console.log(raw.trim().charAt(0).toUpperCase() + raw.trim().slice(1));

///////////////////////////////////////////////
//Task 4
// F = C × 9/5 + 32
// K = C + 273.15
let celsius=8;
let fehirenheit=(celsius * 9/5)+32;
let kelvin=celsius +273.15;

console.log(`Celsius= ${celsius.toFixed(1)}C Fehirenhite=${fehirenheit.toFixed(1)}F Kelvin=${kelvin.toFixed(1)}K`);

//////////////////////////////////////////////
// Task 5
// const price = "10";
// const quantity = "20";
// const total = price + quantity;
// console.log(`Total: ${total}`);


// 1st way
// const price = "10";
// const quantity = "20";
// const total = parseInt(price) + parseInt(quantity);
// console.log(`Total: ${total}`);

// 2nd way
const price = "10";
const quantity = "20";
const total = Number(price) + Number(quantity);
console.log(`Total: ${total}`);

///////////////////////////////////////////
// Task 6
// 0     //falsy
// "0"   //truthy
// ""    //falsy
// " "   //truthy
// []    //truthy
// {}    //truthy
// null  //falsy
// undefined //falsy
// NaN       //falsy
// -1        //truthy
// "false"   //truthy
// 0n        //falsy
///////////////////////////////////////////
//Task 7
// ### Task 7 (bonus): Seconds formatter

// Given a number of seconds, print it as `HH:MM:SS`, always with 2 digits per part.

// ```
// 3725  ->  "01:02:05"
// 59    ->  "00:00:59"
// 86399 ->  "23:59:59"
// ```

// Hint: `Math.floor`, `%`, and `padStart`.

// ---

function timeFormatter(numOfSecs){
 let hours=numOfSecs/(60*60)+"";
 let minutes=(numOfSecs%(60*60))/60+"";
 let secs=(numOfSecs%(60*60))%60+"";

 console.log(`${Math.floor(hours.padStart(2))}:${Math.floor(minutes.padStart(2))}:${Math.floor(secs.padStart(2))}`)
 
}

timeFormatter(22555)
//////////////////////////////////////////
// Task 8
// ### Task 8 (bonus): Swap two variables

// ```js
// let a = 5;
// let b = 10;
// ```

// Swap them so `a` is `10` and `b` is `5`.

// 1. Using a temporary variable
// 2. **Without** a temporary variable, using arithmetic
// 3. In one line (hint: destructuring, which you'll learn on Day 3, but try to look it up)

// 1st way
function swap(a,b){
    let temp =a[0];
    a[0]=b[0];
    b[0]=temp;
}
// 2nd way
// function swap(a,b){
//     a=a[0]-b[0];
//     b=a[0]-b[0];
//     a=a[0]-b[0];
// }

// 3rd way
// let swap=(a,b)=>{ a=a-b; b=a-b;a=a-b;}

let x=[2],y=[3];
swap(x,y);
console.log(x,y);   //i passed tem as aarray as primitive data types are passed by value and this will not change the real variables