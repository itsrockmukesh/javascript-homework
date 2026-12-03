//2 
const name = "Rahul Yadav";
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

