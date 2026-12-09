//2 
const name = "Mukesh Kumar";
const age = 20;
const college = "Mirai College of Technology";
const city = "Benguluru";
const email = "mirai123@gmail.com";
console.table({ name, age, college, city, email });

//3
const celsius = 37;
const fahrenheit = celsius * 9 / 5 + 32;

console.log(`${celsius}°C is = ${fahrenheit}°F`);

// 4. One value from each of JavaScript's eight data types.
const typeExamples = {
  string: "hello",
  number: 42,
  bigint: 9007199254740993n,
  boolean: false,
  undefined: undefined,
  symbol: Symbol("id"),
  object: { course: "JavaScript" },
  null: null,
};

console.log(typeExamples.string);
console.log(typeExamples.number);
console.log(typeExamples.bigint);
console.log(typeExamples.boolean);
console.log(typeExamples.undefined);
console.log(typeExamples.symbol);
console.log(typeExamples.object);
console.log(typeExamples.null);

//5. Type coercion examples
console.log(5 + "2");
console.log("10" - 5);
console.log(true + 1);
console.log(false + 5);
console.log("5" == 5);
console.log("5" === 5);
console.log(null == undefined);
console.log(null === undefined);
console.log(0 == false);
console.log(0 === false);
console.log("" == false);
console.log([] == false);
console.log("20" * 2);
console.log("Hello" + 10);
console.log(NaN === NaN);







//SUM OF THE DIGIT OF A NUMBER
let num1 = 478;
let sum1=0;
while(num1>0){
   sum1=sum1+Math.floor(num1%10);
   num1=Math.floor(num1/10);
}
console.log(sum1);

//CONVERT 3725 INTO HR  MIN AND SEC (1H 2M 5S)
let sec=3725;
let hour=Math.floor(sec/3600);
let min= Math.floor((sec%3600)/60);
let remSec=sec%60;
console.log(`${hour}H ${min}M ${remSec}S`);


//FIND SIMPLE INTEREST AND COMPOUND INTEREST OF THE P=10K,R=8%,T=3Y
const p = 10000;
const r = 8;
const t=3;
const si = (p*r*t)/100;
console.log(si);
const ci = p*((1+r/100)**t)-1;
console.log(ci);


//1) REVERSE OF A NUMBER
let num = 498
let reverse = 0
while(num>0){
    reverse=reverse*10+Math.floor(num%10);
    num=Math.floor(num/10);
}
console.log(reverse);



//2) CONVERT DAYS INTO YEARS MONTHS AND DAYS
let days=800;
let year=Math.floor(days/365);
let remDay=days%365;
let week=Math.floor(remDay/7);
let rem=remDay%7;
console.log(`${year} year ${week} weeks ${rem} days`);



//3)CONVER CM INTO KM M AND CM
let cm=125430;
let km = Math.floor(cm/100000);
let remkm = cm%100000;
let m=Math.floor(remkm/100);
let rems = remkm%100;
console.log(`${km} KM ${m} M ${rems} CM`)



// 4) DISTANCE BETWEEN TWO POINTS
const x1=1
const y1=2
const x2=4
const y2=6
const dist = Math.sqrt((x2-x1)**2+(y2-y1)**2);
console.log(dist);



// 5) SWAPPING A VARIABLE WITHOUT USING THIRD VARIABLE
let a=10;
let b=20;
 a=a+b;
 b=a-b;
 a=a-b;
console.log(a,b);



// 6) SUM OF LAST TWO DIGIT IS EVEN OR ODD;
let numb=1224;
let sum=0;
for(let i=1;i<=2;i++){
   sum=sum+Math.floor(numb%10);
   numb=Math.floor(numb/10);
}
if(sum%2==0)console.log("EVEN");
else console.log("ODD");



// 7) AVERAGE SPEED OF A ROUND TRIP
const v1 = 60;
const v2 = 40;
const averageSpeed = (2*v1*v2)/(v1+v2);
console.log(averageSpeed);


//DAY 2 HOMEWORK

//1) CALCULATOR USING SWITCH CASE;
let x=10;
let y=5;
let op= "-";

switch(op){
   case "+":console.log(x+y);
   break;

   case "*":console.log(x*y);
   break;

   case "**":console.log(x**y);
   break;

   case "-": console.log(x-y);
   break;

   case "%":console.log(x%y);
   break;

   case "/":
        if(y!=0){
         console.log(x/y);
        } 
        else{
         console.log("Cannot divide by zero");
        }
      break;


   default:console.log("Invalid Operator");
}


//2) CHECK LEAP YEAR
let years=2027;
if(years%400==0){
   console.log("Leap Year");
}
else if(years%4==0){
   console.log("Leap Year");
}
else if(years%100==0){
   console.log("Not a Leap Year");
}
else{
   console.log("Not a Leap Year");
}


//3) LARGEST OF THREE NUMBER
let q = 55;
let j = 22;
let c = 78;

if(q>j && q>c){
   console.log(q);
}
else if(j>q && b>c) {
   console.log(j);
}
else{
   console.log(c);
}



//4) ELECTRIC BILL CALCULATER
let unit=347;
let bill=0;
if(unit<=100) {
   bill=unit*5;
}
else if(unit<=200){
    bill=(100*5)+(unit-100)*7;
}
else if(unit<=300){
    bill=(100*5)+(100*7)+(unit-200)*10;
}
else {
    bill=(100*5)+(100*7)+(100*10);
}

console.log(bill);


//5)CHECK TRIANGLE AND ITS TYPE
let s1=5;
let s2=3;
let s3=4;

if(s1+s2>s3 && s2+s3>s1 && s1+s3>s2){
    if(s1==s2 && s2==s3) {
      console.log("Equilateral Triangle");
    }
    else if(s1==s2 || s2==s3 || s1==s3) {
      console.log("Isosceles Triangle");
    }
    else{
      console.log("Scalene Triangle");
    }
}
else {
   console.log("Not a Triangle");
}


//6)FACTORIAL
let number=5;
let fact=1;
for(let i=1;i<=number;i++) {
   fact=fact*i;
}
console.log(fact);


//7)PRIME NUMBER
let num2=7;
let count=0;

for(let i=1;i<=num2;i++){
   if(num%i==0){
      count++;
   }
}
if(count==2){
   console.log("Prime Number");
}
else{
   console.log("Not a Prime Number");
}


//8)REVERSE A NUMBER
let num3=7659;
let rev=0;

while(num3>0){
    let rem=num3%10;
    rev=rev*10+rem;
    num3=Math.floor(num3/10);
}
console.log(rev);


//9)PALINDROME
let num4=323;
let temp=num4;
let rev1=0;

while(num>0) {
    let rem=num4%10;
    rev=rev*10+rem4;
    num4=Math.floor(num4/10);
}
if(temp==rev){
   console.log("Palindrome");
}
else{
   console.log("Not a Palindrome");
}


//10)FIBONACHI SERIES
let n = 5;
let a1 = 0;
let b1 = 1;

for (let i=1;i<=n;i++){
    console.log(a1);
    let c=a1+b1;
    a1=b1;
    b1=c;
}


//11)BINARY TO DECIMAL
let num5=11;
let decimal=0;
let i=0;
while(num5>0){
    let rem=num5%10;
    decimal=decimal+rem*Math.pow(2, i);
    num5=Math.floor(num5/10);
    i++;
}
console.log(decimal);

//DECIMAL TO BINARY
let numb1=10;
let binary="";

while(numb1>0) {
    let rem=numb1%2;
    binary=rem+binary;
    numb1=Math.floor(numb1/2);
}
console.log(binary);


//PPT QUESTIONS
//1) AMSTRONG NUMBER
let numb2=153;
let te=numb2;
let sums=0;

while(numb2>0){
    let rem=numb2%10;
    sums=sums+rem**3;
    numb2=Math.floor(numb2/10);
}

if (sums==te) {
    console.log("Armstrong Number");
}
else {
    console.log("Not an Armstrong Number");
}


//2) PRIME NO 1 TO 50
for (let i=2;i<=50;i++){
    let count=0;
    for (let j=1;j<=i;j++){
      if(i%j==0){
         count++;
      }
    }
    if(count==2){
      console.log(i);
    }
}



//3) DIGIT COUNT & SUM
let n1=7423;
let tempe=n1;
let counts=0;
let add=0;

while(tempe>0) {
    let digit=tempe%10;
    counts++;
    add+=digit;
    tempe=Math.floor(tempe/10);
}
console.log("Number of digits:",counts);
console.log("Sum of digits:",add);



//4) DISCOUNT RULE
let amount=6473;
let isMember=true;
let discount=0;

if(amount>5000){
   discount=20;
}
else if(amount>2000) {
   discount=10;
}
if(isMember){
    discount+=5;
}
let discountAmount=amount*discount/100;
let finalAmount=amount-discountAmount;

console.log("Discount:",discount+"%");
console.log("Discount Amount:",discountAmount);
console.log("Final Amount:",finalAmount);



//5) DAY PLANNER WITH SWICH
let dayNumber=3;
switch (dayNumber) {
   case 1:console.log("Monday - Workday");
     break;

    case 2:console.log("Tuesday - Workday");
      break;

    case 3:console.log("Wednesday - Workday");
      break;

    case 4:console.log("Thursday - Workday");
      break;

    case 5:console.log("Friday - Workday");
      break;

    case 6:console.log("Saturday - Weekend");
      break;

    case 7:console.log("Sunday - Weekend");
      break;

    default: console.log("Invalid Input");
}


//6) TABLE 1 TO 10
for(let i=1;i<=10;i++){
    console.log("Table of", i);
    for(let j= 1;j<=10;j++){
      console.log(i,"X",j,"=",i*j);
    }
    console.log();
}


//7) NUMBER GUESSING
let secret=37;
let guess=1;
let tries=0;
while(guess!=secret) {
   tries++;
   guess++;
}
console.log("Found in ",tries," tries");