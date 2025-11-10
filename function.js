//Named function
function FoodOrder(){
    let FoodItem="veg-Biriyani";
    let FoodPrice=200;
    console.log(FoodItem);
    console.log(FoodPrice)
}
FoodOrder();


//Anonymous Function With Arguments
const BankDetails=function(BankName,IFSC){
    console.log(BankName);
    console.log(IFSC);
}
BankDetails("HDFC",1234);


//Default Parameter
function greet(name){
    console.log("Hello",+name);
}
greet();


//Rest Parameters
function SumAll(...numbers){
    let total=0;
    for(let num of numbers){
        total=total+num;
    }
    console.log(total);
}
SumAll(10,20,40);

//Arrow Function
const Multiply=(a,b)=>{
    const result1=a*b;
    return result1;
}
console.log(Multiply(5,3));

//IIFE
(function(){
    console.log("Immediately Executed after creation");
})();

//Callback function
function num(callback,a,b){
    const add=a+b;
    callback(add);
}
function display(result){
    console.log(result);
}
num(display,10,20);

//SETtiMEout()
function displayMessage(name) {
  console.log(`Hello, ${name}!`);
}

setTimeout(displayMessage, 3000, "Vasavi");


//setinterval()
function greet1(name, age) {
  console.log(`Hello ${name}, you are ${age} years old!`);
}

setInterval(greet1, 2000, "Vasavi", 22);


//constructor function
function Person(name,age){                 //this-refer to the object being created.
    this.name=name;
    this.age=age;
}
const user = new Person("vasavi",22);
console.log(user.name);
console.log(user.age);




//Nested function
function Area(length,width){
    function multiply(){
        return length*width;
    }
    const area=multiply();
    console.log(`Area of Rectangle:${area}`);
}
Area(10,5);
