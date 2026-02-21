// // var let const

// // var is globally scope and this is not recommended use let 



// const userName = "Ahmed";
// const age = 22;
// const rating = 4.5;
// const isCool = true;
// const x = null;  
// const y = undefined;
// let z;   // this is undefined as will

// console.log(typeof(z));
// console.log(typeof y);

// // concatenation

// console.log("my name is " + (userName) + "and I am " + (age));

// console.log(`my name is ${userName} and i am ${age}`);
// const hello = `my name is ${userName} and i am ${age}`;
// console.log(hello); 

// console.log(userName.length);
// console.log(userName.toUpperCase());
// console.log(userName.toLowerCase());
// console.log(userName.substring(0,3).toUpperCase());
// console.log(userName.split(""));


// // arrays


const numbers = new Array(1,2,3,4,5);
const fruits =['orange',"apple", "mango" ,10 ,true];
fruits.push("pears");
fruits.unshift("strawberries");
fruits.pop();
console.log(fruits.includes("apple"));
console.log(fruits);
console.log(fruits[0]);


// const person = {
//     firstName: "Ahmed",
//     lastName: "Hemdan",
//     age: 22,
//     hobbies: ["esport", 'proggramming', "movies"],
//     address: {
//         street: "strees drress",
//         city: "qalama",
//         governate: "qalyobiha"
//     }
// }

// // console.log(person);
// // console.log(person.firstName);
// // console.log(person.address.city);
// // console.log(person.hobbies[2]);

// const {firstName , lastName , address:{city}  , hobbies  }   = person;
// console.log(city);
// console.log(hobbies);

// person.email = "hemdan@gmail.com";

// console.log(person.email);


// const todos = [
//     {
//         id: 1,
//         text: "Take out trash",
//         isCompleted: true
//     },
//     {
//         id: 2,
//         text: "Metting with boss",
//         isCompleted: true
//     },
//     {
//         id: 3,
//         text: "discord with friends",
//         isCompleted: false
//     },
// ];

// console.log(todos);

// const todoJson = JSON.stringify(todos);
// console.log(todoJson);

// loops 


// for( let i =0 ; i<10 ; i++){
//     console.log(i);
// }

// let i = 0;
// while (i < 10) {
//     console.log(i);
//     i++;
// }


// for (let i = 0; i < todos.length; i++) {
//     console.log(todos[i].text);
// }

// for(let todo of todos){
//     console.log(todo.text);
// }

// todos.forEach(function(todo){
//     console.log(todo.text);
// });


// const todoText= todos.map(function(todo){
//     return todo.text   ;
// });

// console.log(todoText);


// const todoCompleted = todos.filter(function (todo) {
//     return todo.isCompleted === true;
// }).map(function (todo) {
//     return todo.text;
// });

// console.log(todoCompleted);


// if statement 
// == means that the value equal the another value you compare 
//=== meant that the value and the data type is equal the another value you compare 



// const x = 20;

// if (x === 10) {
//     console.log(`x is 10`);
// } else if (x === 30) {
//     console.log("x is  30 ");
// } else {
//     console.log("X is not what you think it is ");
// }


// const x = 11;
// const color = x > 10 ? "red" : "blue";

// console.log(color);




//switch 

// const color = "green";

// switch (color) {
//     case 'red':
//         console.log("color is red");
//         break;
//     case "blue":
//         console.log("color is blue");
//         break;


//     default:
//         console.log("color is not red or blue");
//         break;
// }



// Functions 

// function addNumbers(num1 = 4, num2 = 1) {
//     return num1 + num2;
// }
// console.log(addNumbers(9, 8));


// const addNumbers = (num1, num2) => num1 + num2;

// console.log(addNumbers(2, 4));




// OOP

// objects
// function Person(firstName, lastName, dob) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.dob = new Date(dob);
// }

// Person.prototype.getBirthYear = function () {
//     return this.dob.getFullYear();
// }

// Person.prototype.getFullName = function () {
//     return `${this.firstName} ${this.lastName}`;
// }

// const person1 = new Person("Ahmed", "Hemdan", "6-16-2003");
// console.log(person1);
// console.log(person1.dob);

// console.log(person1.getBirthYear());
// console.log(person1.getFullName());


//class 


// class Person {
//     constructor(firstName, lastName, dob) {
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.dob = new Date(dob);
//     }


//     getBirthYear() {
//         return this.dob.getFullYear();
//     }
//     getFullName() {
//         return `${this.firstName} ${this.lastName}`;
//     }
// }

// const person1 = new Person("Ahmed","Hemdan", "6-16-2003");
// console.log(person1.firstName);
// console.log(person1.getBirthYear());
// console.log(person1.getFullName());



// DOM


// console.log(document.getElementById("my-form"));
// console.log(document.querySelector(".container"));
// document.querySelectorAll(".item").forEach(function(item){
//     console.log(item);
// });
// console.log(document.getElementsByClassName("item"));
// console.log(document.getElementsByTagName("li"));


// const items = document.querySelectorAll(".item");

// items.forEach((item)=> console.log(item));

// const ul = document.querySelector(".items");

// ul.remove();
// ul.lastElementChild.remove();
// ul.firstElementChild.textContent ="Hello";
// ul.children[1].textContent = "brad";
// ul.children[1].innerText ="brad fsdlj";
// ul.lastElementChild.innerHTML = '<h4>hello</h4>';

// btn.style.background = "red";

// const btn = document.querySelector(".btn");


// btn.addEventListener('click', (e) => {

//     e.preventDefault();
//     // console.log(e.target.className);
//     // document.querySelector("#my-form").style.background = "blue";
//     // document.querySelector("body").classList.add("bg-dark");
// });


// const myForm = document.querySelector("#my-form");
// const nameInput = document.querySelector("#name");
// const emailInput = document.querySelector("#email");
// const msg = document.querySelector(".msg");
// const userList = document.querySelector("#users");


// myForm.addEventListener("submit", onSubmit);



// function onSubmit(e) {
//     e.preventDefault();

//     if (nameInput.value === null || nameInput.value === "" || emailInput.value === null || emailInput.value === "") {
//         // document.querySelector(".msg").textContent("Pleas enter the fields").style.color("red");
//         msg.classList.add("error");
//         msg.innerHTML = "Please enter all fields";
//         setTimeout(() => {
//             msg.remove();
//         }, 1500);
//     } else {
//         const li = document.createElement(
//             'li'
//         );
//         li.appendChild(document.createTextNode(`${nameInput.value} : ${emailInput.value}`));
//         userList.appendChild(li);
//         // clear field   

//         nameInput.value = "";
//         emailInput.value = '';
//     }
// }






