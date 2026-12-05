//Task 1
// ### Task 1: FizzBuzz
// The classic. Print the numbers from 1 to 100, except:

// - multiples of 3 print `"Fizz"`
// - multiples of 5 print `"Buzz"`
// - multiples of both print `"FizzBuzz"`

// Once that works, turn it into a function `fizzBuzz(n)` that returns the right string for one number.

function fizzBuzz(n){
   
    if(n%15==0){
        return "FizzBuzz";
    }else if(n%3==0){
       return "Fizz";
    }else if(n%5==0){
       return "Buzz";
    }else{
        return n;
    }
}

console.log(fizzBuzz(15));

///////////////////////////////////////////////////////
// Task 2
// ### Task 2: Grade calculator
// Write `getGrade(score)`:

// | Score                                         | Grade             |
// | --------------------------------------------- | ----------------- |
// | 90-100                                        | A                 |
// | 80-89                                         | B                 |
// | 70-79                                         | C                 |
// | 60-69                                         | D                 |
// | 0-59                                          | F                 |
// | anything else (negative, over 100, not a number) | `"Invalid score"` |

// Handle the invalid cases with guard clauses at the top.

function getGrade(score){
    if(score<=0 || score>100){
        return "Invalid score";
    }else if(score >= 90){
        return "A";
    }else if(score >=80){
        return "A";
    }else if(score >=70){
        return "A";
    }else if(score >=60){
        return "A";
    }else{
        return "F";
    }
}

console.log(getGrade(90));
///////////////////////////////////////////////////////////
// Task 3
// ### Task 3: Day name

// 1. Write `getDayName(n)`. It takes 0 to 6 and returns `"Sunday"` through `"Saturday"`, using a `switch`. Anything else gives `"Invalid day"`.
// 2. Write `isWeekend(n)`. In Egypt the weekend is Friday (`5`) and Saturday (`6`). Use a `switch` where two cases share one `return`, so the fall-through is on purpose this time.
// 3. Now write `isWeekend` again as a one-line arrow function with `||`. Which version do you like better, and why?

// (Tomorrow, once you know arrays and objects, `getDayName` shrinks to one short line.)


function getDayName(n){
    switch(n){
        case 0:
            return "Sunday";
            break;
        case 1:
            return "Monday";
            break;
        case 2:
            return "Tuesday";
            break;
        case 3:
            return "Wednesday";
            break;
        case 4:
            return "Thursday";
            break;
        case 5:
            return "Friday";
            break;
        case 6:
            return "Saturday";
            break;
       default:
        return "Invalid day";
    }
}

function isWeekend(n){           //I preferred this way i think it is more readable and easy to understand
  switch(n){
    case 5:
    case 6:
        return true;
    default:
        return false;
  }
}

// let isWeekend=n =>(n==5 || n==6) ? true : false;  

console.log(getDayName(5));
console.log(isWeekend(5));
/////////////////////////////////////////////////////////////
// Task 4
// ### Task 4: Defaults done right

// Write `describeUser(name, age, isAdmin)`, which returns a string like:

// ```
// Ali, 25 years old, admin: false
// ```

// Defaults: `name` is `"Anonymous"`, `age` is `18`, `isAdmin` is `false`.

// Then think about this: if you'd used `||` for the defaults instead of default parameters (or `??`), what would `describeUser("Ali", 0)` give you? Why is that a bug?

function describeUser(name="Anonymous", age=18, isAdmin=false){
      return `${name}, ${age} years old, admin : ${isAdmin}`;
}

console.log(describeUser("Ahmed", 25));  

// function describeUser(name??="Anonymous", age||=18, isAdmin=false){  //gives error because the syntax is wrong, you can't use ?? or || in function parameters like that
//       return `${name}, ${age} years old, admin : ${isAdmin}`;
// }
//////////////////////////////////////////////////////////////

// Task 5
// ### Task 5: Sum and average of a range

// 1. Write `sumRange(from, to)`. It returns the sum of every whole number from `from` to `to`, both included. Use a loop.
// 2. Add a guard clause: if `from > to`, return `null`.
// 3. Write `averageRange(from, to)`, which calls `sumRange` instead of repeating the loop.

// ```js
// sumRange(1, 10);     // 55
// sumRange(5, 5);      // 5
// sumRange(10, 1);     // null
// averageRange(1, 10); // 5.5
// ```


function sumRange(from, to){
    if(from==to){
        return from;
    }else if(from>to){
        return null;
    }
    let sum=0;
    let avg=0;

    for(let i=from;i<=to;i++){
       sum+=i;
    }
     return sum;
}

function averageRange(from, to){
 
    let sum=sumRange(from, to);
    let avg=sum/(to-from+1);
     return avg;
}

console.log(averageRange(1, 20));

///////////////////////////////////////////////////////
// Task 6
// ### Task 6: Multiplication table

// Write `multiplicationTable(n)`. It returns a string with the table for `n`, from 1 to 10:

// ```
// 7 x 1 = 7
// 7 x 2 = 14
// ...
// 7 x 10 = 70
// ```

// If you have time, print the whole 1-10 table as a grid with nested loops.

function multiplicationTable(n){
    let multiplicationTable ="";
    for(let i=1;i<=10;i++){
     multiplicationTable +=`${n} x ${i} = ${n*i}\n`;
    }
    return multiplicationTable ;
}

function multiplicationTableOfAllNumbers(){
    let multiplicationTable ="";
    for(let i=1;i<=10;i++){
         for(let j=0;j<10;j++){
            multiplicationTable +=`${i} x ${j} = ${i*j}     `;
         }
          multiplicationTable +="\n";
    }
    return multiplicationTable ;
}


console.log( multiplicationTable(7));
console.log( multiplicationTableOfAllNumbers());

///////////////////////////////////////////////////////
//Task 7
// `isPrime(n)` returns `true` if `n` is prime, meaning it's greater than 1 and only divisible by 1 and itself.

// Hint: you only need to try divisors up to `Math.sqrt(n)`. Can you work out why?

// Then write `primesUpTo(n)`, which returns a string of all the primes up to `n`, separated by commas:

// ```js
// primesUpTo(20); // "2, 3, 5, 7, 11, 13, 17, 19"
// ```

// Hint: only add `", "` in front of a number if the string already has something in it.

function isPrime(n){
    if(n<=1){return false}
    if(n==2){return true}
    for(let i=2;i<=Math.sqrt(n);i++){
       if(n%i==0){
         return false;
       }
    }
    return true;
}


function primesUpTo(n){
    let primeNumbers="";
   
    if(n<=1){return ""}
    if(n==2){primeNumbers+=2}
   for(let i=2;i<=n;i++){
     let prime=true;
    for(let j=2;j<=Math.sqrt(i);j++){
       if(i%j==0){
        prime=false;
        break;
       }
      
    }
    if(prime){
       primeNumbers+=" "+i;
    }
   }
    return primeNumbers;
}
console.log(isPrime(9));
console.log(primesUpTo(20));


//////////////////////////////////////////////

// Task 8
// ### Task 8 (bonus): Reverse a string, check palindromes
// 1. `reverse(str)` with a loop. No `split`/`reverse`/`join`; the point is the loop practice.
// 2. `isPalindrome(str)`, ignoring case and spaces:

// ```js
// isPalindrome("Racecar");                     // true
// isPalindrome("A man a plan a canal Panama"); // true
// isPalindrome("hello");                       // false
// ```

// ---

function reverse(str){
    let reversedStr="";
    for(let i=str.length-1;i>=0;i--){
        reversedStr+=str[i];
    }
    return reversedStr;
}

function isPalindrome(str){
    if(str==reverse(str)){
        return true;
    }
    return false;
}

console.log(isPalindrome("abcba"));


//////////////////////////////////////////////
// Task 9
// ### Task 9 (bonus): Count vowels

// `countVowels(str)` returns how many vowels (a, e, i, o, u) are in a string, ignoring case.

// ---

function countVowels(str){
    var count =0;
    for (let c of str){
     switch(c){
        case 'a':
        case 'A':
        case 'o':
        case 'O':
        case 'u':
        case 'U':
        case 'i':
        case 'I':
        case 'e':
        case 'E':
            count++;
     }
    }
    return count;
}

console.log(countVowels("mariam"))

////////////////////////////////////////////////////////
// Task 10
// ### Task 10 (bonus): Password strength

// `checkPassword(pw)` returns `"weak"`, `"medium"` or `"strong"`:

// - weak: shorter than 8 characters
// - medium: 8 or more characters, but missing either a digit or an uppercase letter
// - strong: 8 or more characters, with at least one digit and at least one uppercase letter

// Hint: loop over the characters. `char >= "0" && char <= "9"` tells you whether a character is a digit.
function checkPassword(pw){
    if(pw.length<8){
        return "weak";
    }else{
        for(let c of pw){
            if(/[0-9A-Z]/.test(c)){
                  return "strong"
            }
        }
        return "medium";
    }
}

console.log(checkPassword("fcM256uFhy"));

