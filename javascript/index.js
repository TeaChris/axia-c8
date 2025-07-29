// V8 engine is the JavaScript engine that powers Chrome and Node.js.
// It compiles JavaScript to native machine code before executing it, which makes it fast.
// ES6 (ECMAScript 2015) introduced many new features to JavaScript, such as arrow functions, classes, and template literals.

// primitive data-types
// 1. String
// let name = 'Temitayo'
// console.log(name)
// 2. Number
// let age = 25
// console.log(age)
// 3. Boolean === true or false
// let isStudent = false
// console.log(isStudent)
// 4. Undefined
// let address
// console.log(address) // undefined
// 5. Null
// let phoneNumber = null
// console.log(phoneNumber) // null
// 6. Symbol (ES6)
// 7. BigInt (ES11)

// variables
// 1. var (function-scoped, can be redeclared and updated)
// console.log(city) // undefined due to hoisting
// var city = 'Lagos'
// console.log(city) // Lagos
// 2. let (block-scoped, can be updated but not redeclared)
// let country = 'Nigeria'
// console.log(country) // Nigeria
// // 3. const (block-scoped, cannot be updated or redeclared)
// const continent = 'Africa'
// console.log(continent) // Africa

// let class = 10

// let if =

// let isStudent = true

// const IS_STUDENT = false

// Operators
// 1. Arithmetic Operators
// let a = 10
// let b = 5
// console.log(a * b)

// 2. Assignment Operators
// let x = 10
// x += 5 // x = x + 5
// console.log(x) // 15

// 3. Comparison Operators
// let num1 = 10
// let num2 = '10'

// console.log(num1 === Number(num2)) // true (loose equality, type coercion)
// console.log(num1 + num2)

// let number = 'wert'

// console.log(String(number2))
// console.log(Number(number2))

// let value1 = 10
// let value2 = '5'

// console.log(false - 7)

// issue Driver's license number

// OR operator ||

// let number = 2

// if (number === 2) {
//   // code to execute if condition is true
//   console.log('Number is 2')
// } else if (number === 3) {
//   // code to execute if the first condition is false and this condition is true
//   console.log('Number is 3')
// } else if (number === 4) {
//   // code to execute if the first two conditions are false and this condition is true
//   console.log('Number is 4')
// } else if (number === 5) {
//   // code to execute if the first three conditions are false and this condition is true
//   console.log('Number is 5')
// } else {
//   // code to execute if all previous conditions are false
//   console.log('Number is not 2, 3, 4, or 5')
// }

// OPERATORS
// 1. Logical Operators
// AND operator &&
// OR operator ||
// NOT operator !

// let isAdmin = true

// if (isAdmin) {
//   console.log('Access denied. You are not an admin.')
// } else {
//   console.log('Welcome, Admin!')
// }

// let height = 170
// let hairColor = 'black'

// if (height >= 180 && hairColor === 'black') {
//   console.log(
//     `Visa Approved because height is ${height}cm and hair color is ${hairColor}`
//   )
// } else {
//   console.log(
//     `Visa Denied because height is not ${height}cm and hair color is not ${hairColor}`
//   )
// }

// switch statement

// let day = 'Monday'

// switch (day) {
//   case 'Monday':
//     console.log('Day is Monday!')
//     break
//   case 'Tuesday':
//     console.log('Day is Tuesday!')
//     break
//   case 'Wednesday':
//     console.log('Midweek day')
//     break
//   case 'Thursday':
//     console.log('Almost weekend')
//     break
//   case 'Friday':
//     console.log('End of the work week')
//     break
//   case 'Saturday':
//   case 'Sunday':
//     console.log('Weekend!')
//     break
//   default:
//     console.log('Not a valid day')
// }

// fira code mono

// LOOPS
// TODO: for loop, while loop, do-while loop...

// JAVASCRIPT FUNCTIONS

// logs in a user
// logs out user
// checks if user is logged in
// checks if user is an admin

// FUNCTION TYPES
// 1. Function Declaration
// 2. Function Expression
// 3. Arrow Function (ES6)
// 4. Immediately Invoked Function Expression (IIFE)
// 5. Higher-Order Functions (functions that take other functions as arguments or return functions)
// 6. Callback Functions (functions passed as arguments to other functions)
// 7. Anonymous Functions (functions without a name, often used in callbacks or as arguments)

// 1. Function Declaration
// function sayHello(name) {
//   // code block
//   console.log(`Hello, ${name}!`)
// }

// call the function or invoke the function
// sayHello('Temitayo')

// 2. Function Expression

// const goodbye = function (name) {
//   console.log(`Goodbye, ${name}!`)
// }

// goodbye('Kelechi')

// 3. Arrow Function (ES6)
// const add = (firstName, lastName) => {
//   return a + b
// }

// console.log(add(10, 5))

// const square = (x) => x * x

// console.log(square(5)) // 25

// 4. Immediately Invoked Function Expression (IIFE)

// ;(function () {
//   console.log('This is an IIFE (Immediately Invoked Function Expression)')
// })()

// 5. Anonymous Function

// document.addEventListener('click', function () {
//   console.log('Document was clicked!')
// })

// callback function

// JAVASCRIPT ARRAYS AND OBJECTS
// 1. Arrays
let fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi', 'mango']
let colors = ['purple', 'green', 'red', 'blue']
// 0,1,2,3,4,5
// console.log(fruits)

// update the value of the element with the index of 2
// fruits[2] = 'pawpaw'
// console.log(fruits)

// let gender = ['male']
// let userInput

// const sendResponse = () => {
//   if (userInput === 'male') {
//     sendResponse = 'oh, you are a man!'
//   } else if (userInput === 'female') {
//     sendResponse = 'oh, you are a woman!'
//   } else {
//     sendResponse = 'hey man, i dont know what you are'
//   }
// }

// array.push ==> add one or more element to the end of an array
// array.pop

// upon signup ==> fullname
// username, pp,

// string[]

// fruits.push('pineapple')
// console.log(fruits)

// fruits.pop()
// console.log(fruits)

// fruits.unshift('watermelon')
// console.log(fruits)

// let newFruits = fruits.slice(0, 3)
// console.log(newFruits)

// let recentFruits = fruits.slice(0, 3).map((fruit) => fruit)

// console.log({ recentFruits })

// array.sort, array.filter, array.map

// array.sort

// let grades = [90, 60, 80]

// let newGrade = grades.sort((a, b) => a - b)

// console.log(newGrade)

// let scores = [35, 60, 80, 45, 90]

// let passed = scores.filter(function (score) {
//   return score > 60
// })

// console.log(passed)

// let names = ['Temitope', 'Ayishat', 'Tarila', 'Frank']

// let greeting = names.map((name) => 'Hello ' + name + '!')

// console.log({ greeting })

let user = {
  name: 'Jinadu Faith',
  gender: 'Female',
  height: "5'6",
  weight: '200kg',
  age: 8,
  isStudent: true,
  address: {
    street: "God's will avenue",
    no: 'number 32',
    postalCode: '110011',
    state: 'Lagos',
    country: 'Nigeria',
  },
}

// console.log(Object.keys(person))
// console.log(Object.values(person))

// let newHeight = person.height.splice
// person.height = '7'
// console.log(person)

// Object.keys()
// Object.values()
// Object.entries()
// delete;

let number = ['1', '2', '3']

// number.map

// person.

// let number1 = 018
// let number2 = 017

// console.log(number1 == '018') //true
// console.log(number2 == '017') // false

//write a function that takes a number and returns 'even' or 'odd' without using if or else?

const evenOdd = (n) => {
  return n % 2 === 0 ? 'even' : 'odd'
}

// console.log(evenOdd(5))

// if (2 === 2) {
//   console.log('two is two')
// } else {
//   console.log('two is not two')
// }

// &&

//

// DOM MANIPULAtION

// append and appendChild
const body = document.body

// body.append('Ebere Temitope!') // any data type can be appended to the body including NODES
// body.appendChild(div('Ebere Temitope!'))
// body.appendChild(div)
// body.appendChild(body.createElement('div'))
// const name = 'Ebere Temitope'
// body.appendChild(name)

// body.appendChild(document.createElement('Ebere Temitope!'))

// body.appendChild(document.createElement('div'))
// const h1 = document.createElement('h1')
// h1.innerText = 'Ebere Temitope!'

const div = document.querySelector('div')

const ebere = document.querySelector('#ebere')
const temitope = document.querySelector('#temitope')

// div.innerText = 'Ebere Temitope!'
// div.textContent = 'Ebere Temitope!'

// console.log(div.innerText)
// console.log(div.textContent)
// div.appendChild(h1)

// div.removeChild(temitope)

temitope.id = 'renewedTemitopeID'
temitope.className = 'renewedTemitopeClass'
console.log(temitope.id)
console.log(temitope.className)
