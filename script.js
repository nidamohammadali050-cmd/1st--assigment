//(chapter 1) alert function with line breaks 
alert("Hello!\nWelcome To Java Script\nRead my full code");

//(chapter 2) Variables gor string
var firstName;
firstName = ("Nida Ali"); //"Nida Ali " is string 
console.log(firstName);

var RollNo;
RollNo = (24); //24 is number value
console.log("Roll No =" , RollNo); 

//variable value and kesy in one line
var fileName = ("javascript");
console.log( "fileName =" , fileName);

//condination
console.log("Nida" + "Ali");

var student = {
    Name:"Arbish",
    class: 2,
    age: "Eight Years",
    RollNo: 24, // Number
    isPassed: true, //boolen
    registar: null,
    Marks: {
        English: 24,
        urdu: 32,
        Math: 40
    },

};
console.log(student);
console.log(typeof student);
console.log(typeof student.Name);

var Online_clothing_store ={
    Shop_link:"@clothingstore.com",
    Visitor_Name:"Zyhra Collection",
    clothes_order: 25,


};
console.log("Online_clothing_store" , Online_clothing_store);
alert("Welcome\nOnline clothing Store");
// (chapter 4) Legal and ill legal variables
//legal variables
console.log("Rules of naming JS variables")
var Name = "Nida";   
var city_Name = "karachi";
var Birthyear = 1999;
console.log("Name=" , Name);
console.log("city_Name=" , city_Name);
console.log("Birthyear=" , Birthyear);

//illegal variables
//var name = 2nida;
//var city_Name = "alert";
//console BirthYear = a1999;
console.log("not use these naming variables");
console.log("if\nconsole\nalert\nfunction");

//Math experssion
console.log("Math experssion")
console.log("addition =", 10+12)
console.log("subtraction =", 48-32)
console.log("Multiply =", 12*5)
console.log("divide =" ,8/24 )  

console.log("variables Number Maths Experssion")
var a = 5;
var b = 10;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

//modulus
console.log("Modulus");
console.log(a%b);
console.log(a**b);
console.log("cocondination");
console.log(5 +"10");
//increment
console.log("increment");
var a = 10;
a++
console.log( "a++ =", a++);

var Nida_age = 27;
Nida_age++
console.log("Nida age++ =", Nida_age++ )

//decrement
console.log("Decrement");
var b = 24
b--
console.log("b-- =" ,b--);

var Ali_marks = 40;
Ali_marks--
console.log("Ali marks =", Ali_marks--);
 
//BOdMASS
console.log("BODMASS");
console.log(2+12 - 6*9 + 24/3); //2+12 - 54 + 8 , 14 - 54 + 8 , -40 + 8 = -32
console.log(7*5 + 50-2 - 28/4); // 35 + 50-2 - 7 , = 76 



